import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../lib/supabaseClient';
import imageCompression from 'browser-image-compression';
import { Upload, X, Check, Image as ImageIcon, Loader2, Trash2, FolderOpen } from 'lucide-react';

/**
 * MediaLibrary - Composant de médiathèque intelligente avec conversion AVIF optimisée
 * 
 * Fonctionnalités :
 * - Upload d'images avec conversion AVIF (si avantageux)
 * - Comparaison taille : garde le fichier le plus léger (AVIF ou original)
 * - Explorateur de médias depuis Supabase Storage
 * - Support bilingue FR/EN
 * 
 * @param {Function} onSelect - Callback appelé avec l'URL publique de l'image sélectionnée
 * @param {Function} onClose - Callback pour fermer la modale
 * @param {string} lang - Langue active ('fr' ou 'en')
 */
const MediaLibrary = ({ onSelect, onClose, lang = 'fr' }) => {
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  // Traductions
  const t = {
    fr: {
      title: 'Médiathèque AVIF',
      upload: 'Upload',
      converting: 'Optimisation...',
      select: 'Sélectionner',
      delete: 'Supprimer',
      loading: 'Chargement...',
      empty: 'Aucune image',
      dragDrop: 'Glissez-déposez une image ici',
      maxSize: 'Max 10MB',
      deleteConfirm: 'Supprimer cette image ?',
      errorUpload: 'Erreur lors de l\'upload',
      errorDelete: 'Erreur lors de la suppression',
      errorLoad: 'Erreur de chargement'
    },
    en: {
      title: 'AVIF Media Library',
      upload: 'Upload',
      converting: 'Optimizing...',
      select: 'Select',
      delete: 'Delete',
      loading: 'Loading...',
      empty: 'No images',
      dragDrop: 'Drag & drop an image here',
      maxSize: 'Max 5MB',
      deleteConfirm: 'Delete this image?',
      errorUpload: 'Error during upload',
      errorDelete: 'Error during deletion',
      errorLoad: 'Loading error'
    }
  };

  const text = t[lang] || t.fr;

  // Récupération des images
  const fetchImages = useCallback(async () => {
    try {
      setLoading(true);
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

      // Récupération des URLs publiques
      const imageUrls = imageFiles.map(file => ({
        name: file.name,
        url: supabase.storage.from('media').getPublicUrl(file.name).data.publicUrl,
        created_at: file.created_at,
        size: file.metadata?.size
      }));

      setImages(imageUrls);
    } catch (error) {
      console.error(text.errorLoad + ':', error.message);
    } finally {
      setLoading(false);
    }
  }, [text.errorLoad]);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  /**
   * Convertit une image en AVIF côté client
   * Retourne le fichier AVIF converti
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
    } catch (error) {
      console.error('Erreur conversion AVIF:', error);
      throw error;
    }
  };

  /**
   * Détermine le meilleur format à uploader (AVIF si plus léger, sinon original)
   */
  const optimizeAndUpload = async (originalFile) => {
    const originalSize = originalFile.size;
    let bestFile = originalFile;
    let bestFileName = `${Date.now()}-${originalFile.name}`;
    let bestSize = originalSize;
    let usedAvif = false;

    try {
      // Essayer la conversion AVIF
      const { file: avifFile, fileName: avifName, size: avifSize } = await convertToAvif(originalFile);
      
      // Comparer les tailles - garder le plus léger
      if (avifSize < originalSize * 0.9) { // AVIF doit être au moins 10% plus léger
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
  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validation du type de fichier
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      alert('Format non supporté. Utilisez JPG, PNG ou WebP.');
      return;
    }

    // Validation de la taille (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('Fichier trop volumineux. Maximum 10MB.');
      return;
    }

    setUploading(true);

    try {
      // Optimisation et choix du meilleur format
      const { file: uploadFile, fileName, isAvif } = await optimizeAndUpload(file);

      // Upload vers Supabase Storage
      const { error } = await supabase.storage
        .from('media')
        .upload(fileName, uploadFile, {
          cacheControl: '3600',
          upsert: false,
          contentType: isAvif ? 'image/avif' : file.type
        });

      if (error) throw error;

      // Rafraîchir la liste
      await fetchImages();
    } catch (error) {
      alert(text.errorUpload);
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  // Suppression d'une image
  const handleDelete = async (imageName, e) => {
    e.stopPropagation();
    
    if (!confirm(text.deleteConfirm)) return;

    setDeleting(imageName);

    try {
      const { error } = await supabase.storage
        .from('media')
        .remove([imageName]);

      if (error) throw error;

      await fetchImages();
      
      if (selectedImage?.name === imageName) {
        setSelectedImage(null);
      }
    } catch (error) {
      alert(text.errorDelete);
      console.error(error);
    } finally {
      setDeleting(null);
    }
  };

  // Sélection d'une image
  const handleSelect = (image) => {
    setSelectedImage(image);
    onSelect(image.url);
  };

  // Gestion du drag & drop
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      const fakeEvent = { target: { files: [file] } };
      handleUpload(fakeEvent);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <FolderOpen className="w-6 h-6 text-orange-500" />
          <h2 className="text-xl font-black tracking-tighter text-white uppercase">
            {text.title}
          </h2>
          <span className="text-xs text-zinc-500 bg-zinc-900 px-2 py-1 rounded">
            {images.length} {lang === 'fr' ? 'images' : 'images'}
          </span>
        </div>
        <button 
          onClick={onClose} 
          className="p-2 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors rounded-lg"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-grow overflow-y-auto p-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <Loader2 className="animate-spin text-orange-500 w-10 h-10" />
            <span className="text-zinc-500 text-sm uppercase tracking-widest">{text.loading}</span>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {/* Upload Box */}
            <label 
              className="aspect-square border-2 border-dashed border-zinc-700 flex flex-col items-center justify-center cursor-pointer hover:border-orange-500 hover:bg-zinc-900/50 transition-all rounded-lg group"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              {uploading ? (
                <>
                  <Loader2 className="animate-spin w-8 h-8 text-orange-500 mb-2" />
                  <span className="text-[10px] uppercase font-bold tracking-widest text-orange-500">
                    {text.converting}
                  </span>
                </>
              ) : (
                <>
                  <Upload className="w-8 h-8 text-zinc-500 group-hover:text-orange-500 transition-colors mb-2" />
                  <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 group-hover:text-orange-500 transition-colors">
                    {text.upload}
                  </span>
                  <span className="text-[9px] text-zinc-600 mt-1">{text.maxSize}</span>
                </>
              )}
              <input 
                type="file" 
                className="hidden" 
                onChange={handleUpload} 
                accept="image/jpeg,image/png,image/webp,image/jpg" 
                disabled={uploading}
              />
            </label>

            {/* Images Grid */}
            {images.map((img) => (
              <div
                key={img.name}
                onClick={() => handleSelect(img)}
                className={`group relative aspect-square bg-zinc-900 border-2 cursor-pointer overflow-hidden rounded-lg transition-all ${
                  selectedImage?.name === img.name 
                    ? 'border-orange-500 ring-2 ring-orange-500/20' 
                    : 'border-zinc-800 hover:border-zinc-600'
                }`}
              >
                <img 
                  src={img.url} 
                  alt="" 
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                  loading="lazy"
                />
                
                {/* Overlay de sélection */}
                <div className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                  selectedImage?.name === img.name ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}>
                  <div className={`absolute inset-0 ${
                    selectedImage?.name === img.name ? 'bg-orange-500/30' : 'bg-black/40'
                  }`} />
                  {selectedImage?.name === img.name ? (
                    <div className="relative z-10 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                      <Check className="w-6 h-6 text-white" />
                    </div>
                  ) : (
                    <span className="relative z-10 text-[10px] uppercase font-bold tracking-widest text-white">
                      {text.select}
                    </span>
                  )}
                </div>

                {/* Bouton de suppression */}
                <button
                  onClick={(e) => handleDelete(img.name, e)}
                  disabled={deleting === img.name}
                  className="absolute top-2 right-2 p-1.5 bg-red-600/80 hover:bg-red-600 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity z-20"
                  title={text.delete}
                >
                  {deleting === img.name ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Trash2 className="w-3 h-3" />
                  )}
                </button>

                {/* Badge AVIF */}
                {img.name.endsWith('.avif') && (
                  <span className="absolute bottom-2 left-2 text-[9px] bg-orange-500/90 text-white px-1.5 py-0.5 rounded font-bold">
                    AVIF
                  </span>
                )}
              </div>
            ))}

            {/* Empty State */}
            {images.length === 0 && !loading && (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-zinc-500">
                <ImageIcon className="w-16 h-16 mb-4 opacity-30" />
                <p className="text-sm uppercase tracking-widest">{text.empty}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      {selectedImage && (
        <div className="border-t border-zinc-800 px-6 py-4 bg-zinc-900/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={selectedImage.url} 
              alt="" 
              className="w-10 h-10 object-cover rounded border border-zinc-700"
            />
            <div>
              <p className="text-xs text-zinc-400 truncate max-w-[200px] sm:max-w-md">
                {selectedImage.name}
              </p>
              <p className="text-[10px] text-zinc-600 uppercase">
                {lang === 'fr' ? 'Sélectionnée' : 'Selected'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold uppercase tracking-wider transition-colors rounded"
          >
            {lang === 'fr' ? 'Confirmer' : 'Confirm'}
          </button>
        </div>
      )}
    </div>
  );
};

export default MediaLibrary;
