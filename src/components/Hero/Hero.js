import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiDownload, FiMail, FiMapPin } from 'react-icons/fi';
import './Hero.css';
import miFoto from '../../assets/img/yo.jpg';
import cvEs from '../../assets/CvFelipeGoez-Español.pdf';
import cvEn from '../../assets/CvFelipeGoez.pdf';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

const Hero = () => {
  const { t, i18n } = useTranslation();

  // Seleccionar el CV según el idioma actual
  const isSpanish = i18n.resolvedLanguage === 'es';

  return (
    <section id="hero" className="hero section">
      <div className="container">
        <motion.div
          className="bento-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="bento-cell hero-intro" variants={itemVariants}>
            <img src={miFoto} alt={t('hero.name')} className="avatar" />

            <div className="hero-info">
              <h1>{t('hero.name')}</h1>
              <h2>{t('hero.role')}</h2>
              <p className="hero-stack">{t('hero.stack')}</p>

              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  <FiMail aria-hidden="true" />
                  {t('hero.contactMe')}
                </a>
                <a
                  href={isSpanish ? cvEs : cvEn}
                  className="btn btn-outline"
                  download={isSpanish ? 'Felipe-Goez-CV-ES.pdf' : 'Felipe-Goez-CV-EN.pdf'}
                >
                  <FiDownload aria-hidden="true" />
                  {t('hero.downloadCV')}
                </a>
              </div>

              <p className="hero-location">
                <FiMapPin aria-hidden="true" />
                {t('hero.location')}
              </p>
            </div>
          </motion.div>

          <motion.div className="bento-cell" variants={itemVariants}>
            <h3>{t('hero.aboutMe')}</h3>
            <p>{t('hero.bio')}</p>
          </motion.div>

          <motion.div className="bento-cell hero-fun-fact" variants={itemVariants}>
            <h3>{t('hero.funFactTitle')}</h3>
            <p>{t('hero.funFact')}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
