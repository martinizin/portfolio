import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Star, Users, Calendar } from 'lucide-react'

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: 'Sistema DECAB - EPN',
      description: 'Desarrollo frontend como Scrum Master, implementación de CRUDs y métodos de pago para la Escuela Politécnica Nacional.',
      image: '🏛️',
      tech: ['Angular', 'TypeScript', 'Angular Material'],
      liveUrl: '#',
      githubUrl: '#',
      stars: 0,
      members: 5,
      status: 'Completado'
    },
    {
      id: 2,
      title: 'Páginas Web Freelance',
      description: 'Desarrollo, diseño y validaciones de páginas web. Consumo de APIs y estilización de interfaces para clientes.',
      image: '🌐',
      tech: ['HTML', 'CSS', 'JavaScript', 'APIs'],
      liveUrl: '#',
      githubUrl: '#',
      stars: 0,
      members: 1,
      status: 'Activo'
    },
    {
      id: 3,
      title: 'Sistemas de Validación',
      description: 'Implementación de validaciones frontend y backend para mejorar la experiencia del usuario en aplicaciones web.',
      image: '✅',
      tech: ['JavaScript', 'Python', 'Node.js'],
      liveUrl: '#',
      githubUrl: '#',
      stars: 0,
      members: 1,
      status: 'Activo'
    },
    {
      id: 4,
      title: 'Interfaces UI/UX',
      description: 'Diseño y maquetación de interfaces modernas y responsivas, creación de mockups para proyectos web.',
      image: '🎨',
      tech: ['CSS', 'Angular Material', 'Figma'],
      liveUrl: '#',
      githubUrl: '#',
      stars: 0,
      members: 1,
      status: 'Activo'
    },
    {
      id: 5,
      title: 'Proyectos con Docker',
      description: 'Implementación de contenedores Docker para desarrollo y despliegue de aplicaciones web escalables.',
      image: '🐳',
      tech: ['Docker', 'Node.js', 'MySQL'],
      liveUrl: '#',
      githubUrl: '#',
      stars: 0,
      members: 1,
      status: 'En Desarrollo'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Activo':
        return 'bg-green-500'
      case 'Completado':
        return 'bg-blue-500'
      case 'En Desarrollo':
        return 'bg-yellow-500'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <section id="projects" className="py-20 section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-10 w-40 h-40 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 left-10 w-32 h-32 bg-gradient-to-r from-green-500/5 to-cyan-500/5 rounded-full blur-3xl"></div>

      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Mis <span className="gradient-text">Proyectos</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explora mis proyectos recientes y descubre las soluciones que he desarrollado utilizando tecnologías modernas y mejores prácticas.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="glass-effect rounded-2xl overflow-hidden group hover:bg-white/10 transition-all duration-300"
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Project Image/Icon */}
              <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                <span className="text-6xl">{project.image}</span>
                <div className="absolute top-4 right-4">
                  <span className={`inline-block w-3 h-3 ${getStatusColor(project.status)} rounded-full`}></span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <span className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">
                    {project.status}
                  </span>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full border border-blue-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Stats */}
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-current text-yellow-400" />
                      <span>{project.stars}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{project.members}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>2024</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-4">
                  <a
                    href={project.liveUrl}
                    className="flex-1 btn-primary text-center text-sm py-2 px-4 flex items-center justify-center space-x-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    className="btn-secondary text-sm py-2 px-4 flex items-center justify-center"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Projects Teaser */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 mb-6">
            Want to see more projects? Check out my complete portfolio on GitHub.
          </p>
          <a
            href="#"
            className="btn-secondary inline-flex items-center space-x-2"
          >
            <Github className="w-5 h-5" />
            <span>View GitHub Profile</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects