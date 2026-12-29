import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiExternalLink } from 'react-icons/fi';
import './Education.css';

const Education = () => {
  const { t } = useTranslation();
  const studies = t('education.studies', { returnObjects: true });

  return (
    <section id="education" className="education section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {t('education.title')}
        </motion.h2>

        <motion.div
          className="education-grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <article className="education-card">
            <h3>{t('education.studiesTitle')}</h3>
            <ul className="education-studies">
              {studies.map((study) => (
                <li key={study.degree}>
                  <strong>{study.degree}</strong>
                  <span>{study.school}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="education-card">
            <h3>{t('education.english.title')}</h3>
            <p className="education-level">{t('education.english.level')}</p>
            <p>{t('education.english.detail')}</p>
            <a
              className="btn btn-outline"
              href={t('education.english.url')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiExternalLink aria-hidden="true" />
              {t('education.english.link')}
            </a>
          </article>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
