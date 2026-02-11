import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { supabase } from '../../lib/supabaseClient';
import imageCompression from 'browser-image-compression';
import { 
  Upload, 
  Trash2, 
  FolderOpen, 
  Loader2, 
  Image as ImageIcon,
  Check,
  ExternalLink,
  Copy,
  AlertCircle,
  Maximize2,
  FileImage,
  Globe,
  Tag,
  Info
} from 'lucide-react';

/**
 * AdminMediaLibrary - Page de gestion de la médiathèque AVIF optimisée
 * 
 * Fonctionnalités :
 * - Upload avec conversion AVIF intelligente
 * - Affichage des dimensions des images
 * - SEO et accessibilité optimisés
 * - Suppression et gestion des assets
 */
const AdminMediaLibrary = () => {
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImageDimensions, setSelectedImageDimensions] = useState(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(null);

  // SEO - Métadonnées de la page
  const pageMeta = {
    title: 'Médiathèque AVIF | Super-motion Admin',
    description: 'Gestion des assets médias avec conversion automatique AVIF. Optimisation des images pour le web, SEO et performances.',
    keywords: 'médiathèque, AVIF, images, optimisation, SEO, super-motion, media library',
    ogTitle: 'Médiathèque AVIF - Super-motion',
    ogDescription: 'Gestion intelligente des assets médias avec conversion AVIF automatique',
  };

  // Récupération des images
  const fetchImages = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error } = await supabase.storage.from('media').list('', {
        limit: 100,
        offset: 0,
        sortBy: { column: 'created_at', order: 'desc' }
      });

      if (error) throw error;

      // Filtrer uniquement les fichiers images
      const imageFiles = data?.filter(file => 
        file.name.match(/\.(avif|jpg|jpeg|png|webp|gif)$/i)
      ) || [];

      // Récupération des URLs publiques avec dimensions
      const imageUrls = await Promise.all(
        imageFiles.map(async (file) => {
          const url = supabase.storage.from('media').getPublicUrl(file.name).data.publicUrl;
          // Extraire les dimensions si disponibles dans les métadonnées
          const dimensions = file.metadata?.width && file.metadata?.height 
            ? { width: file.metadata.width, height: file.metadata.height }
            : null;
          
          return {
            name: file.name,
            url,
            created_at: file.created_at,
            size: file.metadata?.size,
            dimensions,
            contentType: file.metadata?.mimetype || 'image/unknown'
          };
        })
      );

      setImages(imageUrls);
    } catch (err) {
      console.error('Erreur chargement:', err.message);
      setError('Impossible de charger les images. Vérifiez la configuration du bucket "media".');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  // Extraire les dimensions d'une image
  const getImageDimensions = (file) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
      };
      img.onerror = () => {
        resolve(null);
      };
      img.src = URL.createObjectURL(file);
    });
  };

  // Extraire les dimensions depuis une URL
  const getDimensionsFromUrl = (url) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
      };
      img.onerror = () => {
        resolve(null);
      };
      img.src = url;
    });
  };

  /**
   * Convertit une image en AVIF côté client
   */
  const convertToAvif = async (file) => {
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
      fileType: 'image/avif',
      initialQuality: 0.75,
      alwaysKeepResolution: false,
      preserveExif: false
    };

    try {
      const compressedFile = await imageCompression(file, options);
      const fileName = `${Date.now()}-${file.name.replace(/\.[^/.]+$/, '')}.avif`;
      const avifFile = new File([compressedFile], fileName, { 
        type: 'image/avif' 
      });

      return { file: avifFile, fileName, size: avifFile.size };
    } catch (err) {
      console.error('Erreur conversion AVIF:', err);
      throw err;
    }
  };

  /**
   * Détermine le meilleur format à uploader
   */
  const optimizeAndUpload = async (originalFile) => {
    const originalSize = originalFile.size;
    let bestFile = originalFile;
    let bestFileName = `${Date.now()}-${originalFile.name}`;
    let bestSize = originalSize;
    let usedAvif = false;

    try {
      const { file: avifFile, fileName: avifName, size: avifSize } = await convertToAvif(originalFile);
      
      if (avifSize < originalSize * 0.9) {
        bestFile = avifFile;
        bestFileName = avifName;
        bestSize = avifSize;
        usedAvif = true;
        console.log(`✅ AVIF plus léger: ${(originalSize/1024).toFixed(1)}KB → ${(avifSize/1024).toFixed(1)}KB`);
      } else {
        console.log(`ℹ️ Original conservé: ${(originalSize/1024).toFixed(1)}KB (AVIF: ${(avifSize/1024).toFixed(1)}KB)`);
      }
    } catch (err) {
      console.warn('Conversion AVIF échouée, utilisation du fichier original:', err);
    }

    return { 
      file: bestFile, 
      fileName: bestFileName, 
      size: bestSize,
      isAvif: usedAvif 
    };
  };

  // Upload d'une image
  const handleUpload = async (file) => {
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      alert('Format non supporté. Utilisez JPG, PNG ou WebP.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('Fichier trop volumineux. Maximum 10MB.');
      return;
    }

    setUploading(true);
    setUploadProgress('Analyse...');
    setError(null);

    try {
      // Récupérer les dimensions avant upload
      const dimensions = await getImageDimensions(file);
      setUploadProgress('Optimisation...');

      const { file: uploadFile, fileName, isAvif } = await optimizeAndUpload(file);
      setUploadProgress('Upload...');

      // Upload avec métadonnées
      const { error } = await supabase.storage
        .from('media')
        .upload(fileName, uploadFile, {
          cacheControl: '3600',
          upsert: false,
          contentType: isAvif ? 'image/avif' : file.type,
          metadata: dimensions ? {
            width: dimensions.width,
            height: dimensions.height
          } : undefined
        });

      if (error) throw error;

      await fetchImages();
      
      const newImage = {
        name: fileName,
        url: supabase.storage.from('media').getPublicUrl(fileName).data.publicUrl,
        dimensions
      };
      setSelectedImage(newImage);
      if (dimensions) {
        setSelectedImageDimensions(dimensions);
      }
    } catch (err) {
      console.error('Erreur upload:', err);
      setError('Erreur lors de l\'upload. Vérifiez les permissions du bucket.');
    } finally {
      setUploading(false);
      setUploadProgress(null);
    }
  };

  // Sélection d'une image avec chargement des dimensions
  const handleSelectImage = async (img) => {
    setSelectedImage(img);
    
    if (img.dimensions) {
      setSelectedImageDimensions(img.dimensions);
    } else {
      // Charger les dimensions si pas en cache
      const dims = await getDimensionsFromUrl(img.url);
      setSelectedImageDimensions(dims);
      
      // Mettre à jour l'image dans la liste avec les dimensions
      if (dims) {
        setImages(prev => prev.map(i => 
          i.name === img.name ? { ...i, dimensions: dims } : i
        ));
      }
    }
  };

  // Handler pour input file
  const handleFileInput = (e) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
  };

  // Suppression d'une image
  const handleDelete = async (imageName) => {
    if (!confirm(`Supprimer "${imageName}" ?`)) return;

    setDeleting(imageName);

    try {
      const { error } = await supabase.storage
        .from('media')
        .remove([imageName]);

      if (error) throw error;

      await fetchImages();
      
      if (selectedImage?.name === imageName) {
        setSelectedImage(null);
        setSelectedImageDimensions(null);
      }
    } catch (err) {
      console.error('Erreur suppression:', err);
      alert('Erreur lors de la suppression');
    } finally {
      setDeleting(null);
    }
  };

  // Copier l'URL
  const handleCopyUrl = (url) => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Gestion du drag & drop
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleUpload(files[0]);
    }
  };

  // Formatter la taille
  const formatSize = (bytes) => {
    if (!bytes) return '';
    const kb = bytes / 1024;
    return kb > 1024 
      ? `${(kb / 1024).toFixed(1)} MB` 
      : `${Math.round(kb)} KB`;
  };

  // Générer un alt text SEO-friendly
  const generateAltText = (fileName) => {
    return fileName
      .replace(/\.[^/.]+$/, '')
      .replace(/[_-]/g, ' ')
      .replace(/\d{13}/g, '')
      .trim() || 'Image';
  };

  // Générer le code HTML optimisé SEO
  const generateOptimizedHtml = (img) => {
    const alt = generateAltText(img.name);
    const width = img.dimensions?.width || '';
    const height = img.dimensions?.height || '';
    const isAvif = img.name.endsWith('.avif');
    
    let html = `<img src="${img.url}" `;
    html += `alt="${alt}" `;
    if (width && height) {
      html += `width="${width}" height="${height}" `;
    }
    html += `loading="lazy" `;
    html += `decoding="async" `;
    if (isAvif) {
      html += `type="image/avif" `;
    }
    html += `/>`;
    
    return html;
  };

  return (
    <>
      {/* SEO - Helmet pour les métadonnées */}
      <Helmet>
        <title>{pageMeta.title}</title>
        <meta name="description" content={pageMeta.description} />
        <meta name="keywords" content={pageMeta.keywords} />
        
        {/* Open Graph pour les réseaux sociaux */}
        <meta property="og:title" content={pageMeta.ogTitle} />
        <meta property="og:description" content={pageMeta.ogDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_FR" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageMeta.ogTitle} />
        <meta name="twitter:description" content={pageMeta.ogDescription} />
        
        {/* Géolocalisation */}
        <meta name="geo.region" content="FR" />
        <meta name="geo.placename" content="Paris" />
        <meta name="geo.position" content="48.8566;2.3522" />
        <meta name="ICBM" content="48.8566, 2.3522" />
        
        {/* Accessibilité et SEO */}
        <meta name="robots" content="noindex, nofollow" />
        <html lang="fr" />
      </Helmet>

      {/* Contenu principal avec landmarks ARIA */}
      <main role="main" aria-label="Médiathèque AVIF" className="space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <FolderOpen className="w-8 h-8 text-orange-500" aria-hidden="true" />
              Médiathèque AVIF
            </h1>
            <p className="mt-2 text-zinc-400">
              {images.length} image{images.length !== 1 ? 's' : ''} • Optimisation intelligente
            </p>
          </div>
          
          {/* Upload Button avec label explicite */}
          <label 
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all cursor-pointer
              ${uploading 
                ? 'bg-zinc-700 text-zinc-400 cursor-not-allowed' 
                : 'bg-orange-600 hover:bg-orange-700 text-white focus:ring-2 focus:ring-orange-500 focus:ring-offset-2'
              }
            `}
            aria-label={uploading ? 'Upload en cours' : 'Upload une image'}
          >
            {uploading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                {uploadProgress || 'Optimisation...'}
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" aria-hidden="true" />
                Upload
              </>
            )}
            <input 
              type="file" 
              className="hidden" 
              onChange={handleFileInput}
              accept="image/jpeg,image/png,image/webp,image/jpg"
              disabled={uploading}
              aria-label="Sélectionner une image à uploader"
            />
          </label>
        </header>

        {/* Error Alert accessible */}
        {error && (
          <div 
            role="alert" 
            aria-live="assertive"
            className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            <p>{error}</p>
          </div>
        )}

        {/* Drop Zone avec accessibilité */}
        <section aria-label="Zone de dépôt">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            role="region"
            aria-label="Déposez une image ici"
            className={`
              border-2 border-dashed rounded-xl p-8 text-center transition-all
              ${dragActive 
                ? 'border-orange-500 bg-orange-500/10' 
                : 'border-zinc-700 hover:border-zinc-600'
              }
            `}
          >
            <Upload className={`w-12 h-12 mx-auto mb-3 transition-colors ${dragActive ? 'text-orange-500' : 'text-zinc-500'}`} aria-hidden="true" />
            <p className="text-zinc-300 font-medium">
              Glissez-déposez une image ici
            </p>
            <p className="text-sm text-zinc-500 mt-1">
              JPG, PNG, WebP • Max 10MB • Garde le format le plus léger
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Images Grid */}
          <section className="lg:col-span-2" aria-label="Galerie d'images">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="animate-spin text-orange-500 w-10 h-10 mb-4" aria-hidden="true" />
                <span className="text-zinc-500">Chargement...</span>
              </div>
            ) : images.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-zinc-500 border-2 border-dashed border-zinc-800 rounded-xl">
                <ImageIcon className="w-16 h-16 mb-4 opacity-30" aria-hidden="true" />
                <p className="text-lg font-medium">Aucune image</p>
                <p className="text-sm mt-1">Commencez par uploader une image</p>
              </div>
            ) : (
              <ul 
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
                role="list"
                aria-label={`${images.length} images`}
              >
                {images.map((img) => (
                  <li key={img.name}>
                    <button
                      onClick={() => handleSelectImage(img)}
                      className={`
                        group relative aspect-square bg-zinc-900 border-2 rounded-lg cursor-pointer 
                        overflow-hidden transition-all w-full focus:outline-none focus:ring-2 focus:ring-orange-500
                        ${selectedImage?.name === img.name 
                          ? 'border-orange-500 ring-2 ring-orange-500/20' 
                          : 'border-zinc-800 hover:border-zinc-600'
                        }
                      `}
                      aria-label={`Sélectionner ${generateAltText(img.name)}${img.dimensions ? ` (${img.dimensions.width}x${img.dimensions.height})` : ''}`}
                      aria-pressed={selectedImage?.name === img.name}
                    >
                      <img 
                        src={img.url} 
                        alt={generateAltText(img.name)}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        loading="lazy"
                        decoding="async"
                      />
                      
                      {/* Badge AVIF */}
                      {img.name.endsWith('.avif') && (
                        <span className="absolute top-2 left-2 text-[10px] bg-orange-500 text-white px-1.5 py-0.5 rounded font-bold">
                          AVIF
                        </span>
                      )}

                      {/* Dimensions badge */}
                      {img.dimensions && (
                        <span className="absolute top-2 right-2 text-[9px] bg-black/70 text-white px-1.5 py-0.5 rounded">
                          {img.dimensions.width}×{img.dimensions.height}
                        </span>
                      )}

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(img.url, '_blank');
                          }}
                          className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors cursor-pointer"
                          role="button"
                          aria-label="Ouvrir l'image dans un nouvel onglet"
                          tabIndex={0}
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(img.name);
                          }}
                          className="p-2 bg-red-500/80 hover:bg-red-500 text-white rounded-lg transition-colors cursor-pointer"
                          role="button"
                          aria-label="Supprimer l'image"
                          tabIndex={0}
                        >
                          {deleting === img.name ? (
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          )}
                        </span>
                      </div>

                      {/* Selection Indicator */}
                      {selectedImage?.name === img.name && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="absolute inset-0 bg-orange-500/20" />
                          <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center relative z-10">
                            <Check className="w-6 h-6 text-white" aria-hidden="true" />
                          </div>
                        </div>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Sidebar - Image Details avec SEO */}
          <aside className="lg:col-span-1" aria-label="Détails de l'image">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 sticky top-24">
              {selectedImage ? (
                <article>
                  <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Info className="w-5 h-5 text-orange-500" aria-hidden="true" />
                    Détails
                  </h2>
                  
                  {/* Preview avec dimensions */}
                  <figure className="aspect-video bg-zinc-950 rounded-lg overflow-hidden mb-4">
                    <img 
                      src={selectedImage.url} 
                      alt={generateAltText(selectedImage.name)}
                      className="w-full h-full object-contain"
                      width={selectedImageDimensions?.width}
                      height={selectedImageDimensions?.height}
                    />
                  </figure>

                  {/* Info détaillée */}
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="text-zinc-500 flex items-center gap-1">
                        <FileImage className="w-3 h-3" aria-hidden="true" />
                        Nom du fichier
                      </dt>
                      <dd className="text-zinc-300 break-all font-mono text-xs mt-1">{selectedImage.name}</dd>
                    </div>
                    
                    {selectedImage.size && (
                      <div>
                        <dt className="text-zinc-500">Taille du fichier</dt>
                        <dd className="text-zinc-300 mt-1">{formatSize(selectedImage.size)}</dd>
                      </div>
                    )}
                    
                    {selectedImageDimensions && (
                      <div>
                        <dt className="text-zinc-500 flex items-center gap-1">
                          <Maximize2 className="w-3 h-3" aria-hidden="true" />
                          Dimensions
                        </dt>
                        <dd className="text-zinc-300 mt-1">
                          {selectedImageDimensions.width} × {selectedImageDimensions.height} pixels
                          <span className="text-zinc-500 text-xs ml-2">
                            ({((selectedImageDimensions.width * selectedImageDimensions.height) / 1000000).toFixed(1)} MP)
                          </span>
                        </dd>
                      </div>
                    )}

                    <div>
                      <dt className="text-zinc-500 flex items-center gap-1">
                        <Tag className="w-3 h-3" aria-hidden="true" />
                        Format
                      </dt>
                      <dd className="text-zinc-300 mt-1">
                        {selectedImage.name.endsWith('.avif') ? 'AVIF (optimisé)' : 
                         selectedImage.name.endsWith('.webp') ? 'WebP' :
                         selectedImage.name.endsWith('.png') ? 'PNG' :
                         selectedImage.name.endsWith('.jpg') || selectedImage.name.endsWith('.jpeg') ? 'JPEG' : 'Image'}
                      </dd>
                    </div>
                  </dl>

                  {/* URL optimisée SEO */}
                  <div className="pt-4 border-t border-zinc-800 mt-4">
                    <label 
                      htmlFor="image-url" 
                      className="text-sm text-zinc-500 mb-2 block flex items-center gap-1"
                    >
                      <Globe className="w-3 h-3" aria-hidden="true" />
                      URL publique
                    </label>
                    <div className="flex gap-2">
                      <input 
                        id="image-url"
                        type="text" 
                        value={selectedImage.url}
                        readOnly
                        className="flex-1 px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-400 truncate"
                        aria-label="URL de l'image"
                      />
                      <button
                        onClick={() => handleCopyUrl(selectedImage.url)}
                        className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors focus:ring-2 focus:ring-orange-500"
                        aria-label="Copier l'URL dans le presse-papiers"
                      >
                        {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                      </button>
                    </div>
                    {copied && (
                      <p className="text-xs text-green-500 mt-1" role="status" aria-live="polite">URL copiée !</p>
                    )}
                  </div>

                  {/* Code HTML optimisé SEO */}
                  <div className="pt-4 border-t border-zinc-800 mt-4">
                    <label className="text-sm text-zinc-500 mb-2 block">Code HTML SEO</label>
                    <pre className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-[10px] text-zinc-400 overflow-x-auto whitespace-pre-wrap break-all">
                      <code>{generateOptimizedHtml(selectedImage)}</code>
                    </pre>
                    <button
                      onClick={() => handleCopyUrl(generateOptimizedHtml(selectedImage))}
                      className="mt-2 text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      Copier le code
                    </button>
                  </div>

                  {/* Open in new tab */}
                  <a
                    href={selectedImage.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center justify-center gap-2 w-full px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors text-sm focus:ring-2 focus:ring-orange-500"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    Voir l'image
                  </a>
                </article>
              ) : (
                <div className="text-center py-8 text-zinc-500">
                  <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-30" aria-hidden="true" />
                  <p>Sélectionnez une image pour voir les détails</p>
                </div>
              )}
            </div>

            {/* Info Box SEO */}
            <div className="mt-4 bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
              <h3 className="text-sm font-medium text-zinc-300 mb-2 flex items-center gap-2">
                <Globe className="w-4 h-4 text-orange-500" aria-hidden="true" />
                Optimisation SEO & Accessibilité
              </h3>
              <ul className="text-xs text-zinc-500 space-y-1">
                <li>• Attributs alt descriptifs automatiques</li>
                <li>• Dimensions width/height définies</li>
                <li>• Lazy loading natif</li>
                <li>• Format AVIF si avantageux</li>
                <li>• Accessibilité clavier (A11Y)</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
};

export default AdminMediaLibrary;
