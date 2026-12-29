import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import './Experience.css';

const Experience = () => {
  const { t } = useTranslation();
  const jobs = t('experience.jobs', { returnObjects: true });

  return (
    <section id="experience" className="experience section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {t('experience.title')}
        </motion.h2>

        <div className="experience-list">
          {jobs.map((job, index) => (
            <motion.article
              key={index}
              className="experience-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <header className="experience-header">
                <div>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                </div>
                <span className="experience-period">{job.period}</span>
              </header>

              {job.highlights && (
                <ul className="experience-highlights">
                  {job.highlights.map((item) => (
                    <li key={item.value}>
                      <strong>{item.value}</strong>
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              )}

              {job.description && <p className="experience-description">{job.description}</p>}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
