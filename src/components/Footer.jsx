import React from 'react';
import { ArrowUpRight, Instagram, Twitter, Youtube, Linkedin } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  const footerLinks = {
    studio: [
      { label: t('footer.links.approach'), href: '#approach' },
      { label: t('footer.links.team'), href: '#team' },
      { label: t('footer.links.careers'), href: '#' },
      { label: t('nav.contact'), href: '#contact' },
    ],
    services: [
      { label: t('footer.links.production'), href: '#' },
      { label: t('footer.links.postproduction'), href: '#' },
      { label: t('footer.links.artDirection'), href: '#' },
      { label: t('footer.links.motionDesign'), href: '#' },
    ],
    legal: [
      { label: t('footer.links.legalNotice'), href: '#' },
      { label: t('footer.links.privacy'), href: '#' },
      { label: t('footer.links.cookies'), href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="relative bg-black border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter mb-6">
            {t('footer.cta.title')}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
              {t('footer.cta.subtitle')}
            </span>
          </h2>
          <p className="text-zinc-400 text-lg mb-8">
            {t('footer.cta.description')}
          </p>
          <a
            href="mailto:contact@super-motion.fr"
            className="inline-flex items-center gap-3 px-10 py-5 bg-orange-500 text-black font-bold text-sm uppercase tracking-wider rounded-full hover:bg-white transition-colors duration-300 group"
            data-magnetic
          >
            {t('footer.cta.button')}
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>

      <div className="border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="col-span-2 lg:col-span-2">
              <div className="text-3xl font-black tracking-tighter mb-4">
                <span className="text-white">SUPER</span>
                <span className="text-orange-500">MOTION</span>
              </div>
              <p className="text-zinc-500 text-sm mb-6 max-w-xs">
                {t('footer.description')}
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:border-orange-500 hover:text-orange-500 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">{t('footer.links.studio')}</h4>
              <ul className="space-y-3">
                {footerLinks.studio.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-zinc-500 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">{t('footer.links.services')}</h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-zinc-500 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">{t('footer.links.legal')}</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-zinc-500 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-sm">
            {currentYear} Super Motion. {t('footer.rights')}.
          </p>
          <div className="flex items-center gap-4">
            <LanguageSwitcher variant="minimal" />
            <p className="text-zinc-600 text-sm">
              Paris, France
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
