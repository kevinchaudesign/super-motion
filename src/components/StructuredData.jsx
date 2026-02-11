import React from 'react';

/**
 * StructuredData - Données structurées pour SEO/GEO
 * FWA Standard: Optimisation pour moteurs de réponse (Perplexity, Gemini, SearchGPT)
 */
const StructuredData = () => {
  // Organisation
  const organizationData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Super Motion',
    alternateName: 'Super Motion Studio',
    url: 'https://super-motion.fr',
    logo: 'https://super-motion.fr/logo.png',
    description: 'Studio de production audiovisuelle augmentée basé à Paris. Fusion de l\'expertise humaine et de l\'IA pour créer des productions cinématographiques premium.',
    slogan: 'Où la pellicule rencontre le pixel',
    areaServed: {
      '@type': 'City',
      name: 'Paris',
      containedInPlace: {
        '@type': 'Country',
        name: 'France',
      },
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Paris',
      addressCountry: 'FR',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Service commercial',
      availableLanguage: ['French', 'English'],
    },
    sameAs: [
      'https://www.instagram.com/supermotion',
      'https://www.linkedin.com/company/super-motion',
      'https://vimeo.com/supermotion',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services de Production',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Production Audiovisuelle Augmentée',
            description: 'Tournage 6K-8K avec post-production IA',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Publicité Cinématographique',
            description: 'Spots publicitaires haut de gamme pour marques de luxe',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Contenu Généré par IA',
            description: 'Création de visuels et motion design assistés par intelligence artificielle',
          },
        },
      ],
    },
  };

  // Site Web
  const websiteData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Super Motion',
    url: 'https://super-motion.fr',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://super-motion.fr/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  // Page d'accueil
  const webpageData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Super Motion | Production Audiovisuelle Augmentée à Paris',
    description: 'Studio de production augmentée (Humain + IA) basé à Paris. Vision cinématographique premium pour marques de luxe.',
    url: 'https://super-motion.fr',
    mainEntity: {
      '@type': 'Organization',
      '@id': 'https://super-motion.fr/#organization',
    },
  };

  // FAQ pour featured snippets
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Qu\'est-ce que la production augmentée ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'La production augmentée est une approche innovante qui combine l\'expertise traditionnelle de tournage cinématographique avec les capacités de l\'intelligence artificielle. Chez Super Motion, nous utilisons l\'IA pour l\'upscaling, le compositing, les effets visuels et la génération de contenu, tout en conservant la vision artistique humaine.',
        },
      },
      {
        '@type': 'Question',
        name: 'Quels types de projets réalise Super Motion ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Nous réalisons des publicités cinématographiques, des films corporate premium, des documentaires, du contenu pour marques de luxe et des expériences vidéo immersives. Notre expertise couvre tout le processus de production, du tournage 6K-8K à la post-production augmentée.',
        },
      },
      {
        '@type': 'Question',
        name: 'Où est situé le studio Super Motion ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Super Motion est basé à Paris, France. Nous travaillons avec des clients nationaux et internationaux, offrant une expertise de production audiovisuelle de classe mondiale avec une approche augmentée unique.',
        },
      },
    ],
  };

  // VideoObject pour le showreel
  const videoData = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'Super Motion Showreel 2024',
    description: 'Sélection de nos meilleures réalisations cinématographiques. 3 minutes d\'excellence en production audiovisuelle augmentée.',
    thumbnailUrl: 'https://super-motion.fr/showreel-thumbnail.jpg',
    uploadDate: '2024-01-01',
    duration: 'PT3M24S',
    contentUrl: 'https://super-motion.fr/showreel-2024.mp4',
    embedUrl: 'https://super-motion.fr/showreel',
    productionCompany: {
      '@type': 'Organization',
      name: 'Super Motion',
    },
  };

  // LocalBusiness pour SEO local
  const localBusinessData = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Super Motion',
    image: 'https://super-motion.fr/studio.jpg',
    '@id': 'https://super-motion.fr',
    url: 'https://super-motion.fr',
    telephone: '+33-1-23-45-67-89',
    priceRange: '$$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Adresse du studio',
      addressLocality: 'Paris',
      postalCode: '75000',
      addressCountry: 'FR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 48.8566,
      longitude: 2.3522,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '19:00',
    },
    sameAs: [
      'https://www.instagram.com/supermotion',
      'https://www.linkedin.com/company/super-motion',
      'https://vimeo.com/supermotion',
    ],
  };

  // BreadcrumbList
  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Accueil',
        item: 'https://super-motion.fr',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
    </>
  );
};

export default StructuredData;
