import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';
import app3 from '../../assets/img/app3.png';
import app2 from '../../assets/img/app2.png';
import cupo from '../../assets/img/cupo.png';
import minuta from '../../assets/img/minuta.png';
import capituloCero from '../../assets/img/capitulo-cero.png';
import parceras from '../../assets/img/parceras.png';

const Projects = () => {
  const { t } = useTranslation();
  
  const projects = [
    {
      id: 4,
      title: "Minuta",
      description: t('projects.descriptions.minuta'),
      stack: ["Next.js", "TypeScript", "Gemini", "PostgreSQL (Neon)", "Zod", "Vitest", "GitHub Actions"],
      projectLink: "https://minuta.jfgoezs.online/",
      codeLink: "https://github.com/Jfgoezs/minuta",
      image: minuta
    },
    {
      id: 1,
      title: "Parceras",
      description: t('projects.descriptions.parceras'),
      stack: ["React", "Vite", "Node.js", "Express", "Prisma", "PostgreSQL (Neon)", "Ant Design"],
      projectLink: "https://parceras.jfgoezs.online/",
      codeLink: "https://github.com/Jfgoezs/parceras",
      image: parceras
    },
    {
      id: 2,
      title: "Syncro",
      description: t('projects.descriptions.syncro'),
      stack: ["Next.js", "React", "Prisma", "PostgreSQL (Neon)", "Ant Design"],
      projectLink: "https://syncro.jfgoezs.online/",
      codeLink: "https://github.com/Jfgoezs/syncro",
      image: app2
    },
    {
      id: 5,
      title: "Capítulo Cero",
      description: t('projects.descriptions.capituloCero'),
      stack: ["React", "TypeScript", "Three.js", "GLSL", "SVG", "Vite"],
      projectLink: "https://cero.jfgoezs.online/",
      codeLink: "https://github.com/Jfgoezs/capitulo-cero",
      image: capituloCero
    },
    {
      id: 6,
      title: "Cupo",
      description: t('projects.descriptions.cupo'),
      stack: ["Next.js", "TypeScript", "PostgreSQL (Neon)", "Zod", "Vitest"],
      projectLink: "https://cupo.jfgoezs.online/",
      codeLink: "https://github.com/Jfgoezs/cupo",
      image: cupo
    },
    {
      id: 3,
      title: "Finanzas Mini",
      description: t('projects.descriptions.finanzas'),
      stack: ["Next.js 14", "PostgreSQL (Neon)", "Tailwind CSS", "Prisma", "Recharts", "Ant Design"],
      projectLink: "https://finanzas-mini.jfgoezs.online/", 
      codeLink: "https://github.com/Jfgoezs/finanzas",
      image: app3
    }
  ];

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
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {t('projects.title')}
        </motion.h2>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map(project => (
            <motion.div
              key={project.id}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-stack">
                  {project.stack.map((tech, index) => (
                    <span key={index} className="stack-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.projectLink}
                    className="btn btn-primary"
                    aria-label={`${t('projects.viewProject')}: ${project.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiExternalLink aria-hidden="true" />
                    {t('projects.viewProject')}
                  </a>
                  <a
                    href={project.codeLink}
                    className="btn btn-outline"
                    aria-label={`${t('projects.viewCode')}: ${project.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiGithub aria-hidden="true" />
                    {t('projects.viewCode')}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;