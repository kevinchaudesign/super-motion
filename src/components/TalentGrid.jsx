import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../lib/LanguageContext';
import { useSupabase } from '../lib/SupabaseContext';

const TalentGrid = () => {
  const { profiles, loading } = useSupabase();
  const { t } = useLanguage();

  if (loading) {
    return (
      <section id="talents" className="bg-black py-40 px-6 overflow-hidden">
        <div className="max-w-[1800px] mx-auto">
          <motion.h2 
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-[10vw] font-black text-white leading-none mb-20 tracking-tighter"
          >
            {t('team.title')}<span className="text-orange-600">.</span>
          </motion.h2>
          <div className="flex items-center justify-center h-64">
            <motion.div 
              className="w-8 h-8 border-2 border-orange-600 border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <span className="ml-4 text-zinc-500 text-sm uppercase tracking-widest">{t('team.loading')}</span>
          </div>
        </div>
      </section>
    );
  }

  if (!profiles || profiles.length === 0) {
    return (
      <section id="talents" className="bg-black py-40 px-6 overflow-hidden">
        <div className="max-w-[1800px] mx-auto">
          <motion.h2 
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-[10vw] font-black text-white leading-none mb-20 tracking-tighter"
          >
            {t('team.title')}<span className="text-orange-600">.</span>
          </motion.h2>
          <div className="text-zinc-500 text-center">{t('team.noTeam')}</div>
        </div>
      </section>
    );
  }

  return (
    <section id="talents" className="bg-black py-40 px-6 overflow-hidden">
      <div className="max-w-[1800px] mx-auto">
        <motion.h2 
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-[10vw] font-black text-white leading-none mb-20 tracking-tighter"
        >
          {t('team.title')}<span className="text-orange-600">.</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {profiles.map((profile, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative"
            >
              <div className="relative aspect-[2/3] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                <img
                  src={profile.avatar_url || '/default-avatar.png'}
                  alt={profile.full_name}
                  className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-1000"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="mt-6 flex justify-between items-baseline border-b border-zinc-800 pb-4">
                <h3 className="text-2xl font-bold text-white uppercase tracking-tight">
                  {profile.full_name}
                </h3>
                <span className="text-zinc-500 text-xs font-mono tracking-widest">
                  / {t('team.talents')}_{index.toString().padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TalentGrid;
