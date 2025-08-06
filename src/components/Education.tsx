import React from 'react'
import { motion } from 'framer-motion'

const Education: React.FC = () => {
  // Iconos de simple-icons
  const GraduationCapIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6L23 9l-11-6zM5 13.18l7 3.82 7-3.82V11L12 15 5 11v2.18z"/>
    </svg>
  )

  const AwardIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M5 16L3 21l5.5-1L12 16l3.5 4L21 19l-2-5 1-5.5c0-2.5-2-4.5-4.5-4.5h-5C8 4 6 6 6 8.5L5 16z"/>
    </svg>
  )

  const MailIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
  )

  const PhoneIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
    </svg>
  )

  const MapPinIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
  )

  const GithubIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  )

  const LinkedinIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
  const education = [
    {
      title: 'Ingeniería de Software',
      institution: 'Universidad de las Américas UDLA',
      period: '09/2024 - Presente',
      location: 'Vía a Nayón, Quito',
      icon: '🎓',
      status: 'En curso'
    },
    {
      title: 'Tecnólogo en Desarrollo de Software',
      institution: 'Universidad Politécnica Nacional',
      period: '09/2021 - 08/2024',
      location: 'Av. Ladrón de Guevara E11-253, Quito',
      icon: '💻',
      status: 'Completado'
    },
    {
      title: 'Bachiller Técnico en Electrónica',
      institution: 'Unidad Educativa Salesiana Don Bosco',
      period: '09/2017 - 07/2021',
      location: 'Don Bosco E5 – O6 y Los Ríos, Quito',
      icon: '⚡',
      status: 'Completado'
    }
  ]

  const certifications = [
    { name: 'Certificación Inglés B2 Cambridge', year: '2019', icon: '🇬🇧' },
    { name: 'Curso de metodología SCRUM', institution: 'Buho\'s Academy', year: '2023', icon: '🔄' },
    { name: 'Curso de Excel nivel Intermedio', institution: 'Edutin Academy', year: '2024', icon: '📊' },
    { name: 'Curso de oratoria', institution: 'Coursera', year: '2022', icon: '🎤' },
    { name: 'Curso de Robótica', institution: 'Escuela Politécnica Nacional', year: '2018', icon: '🤖' }
  ]

  const experience = [
    {
      title: 'Desarrollador Frontend Junior',
      company: 'DECAB - Escuela Politécnica Nacional',
      period: '11/2023 - 02/2024',
      tasks: [
        'Scrum master del equipo de desarrollo frontend junior',
        'Implementación de CRUDS',
        'Implementación de método de pago en el sistema',
        'Diseño de mockups',
        'Desarrollo de interfaces'
      ]
    },
    {
      title: 'Desarrollador Web Freelancer',
      company: 'Freelancer - Quito, Ecuador',
      period: '01/2023 - 03/2024',
      tasks: [
        'Desarrollo, diseño y manejo de validaciones de páginas web',
        'Diseño y maquetación de interfaces para páginas web',
        'Consumo de APIs para implementar servicios',
        'Control y manejo de validaciones frontend',
        'Estilización de interfaces'
      ]
    },
    {
      title: 'Docente de Idiomas',
      company: 'Meridian English Center',
      period: '08/2019 - Presente',
      tasks: [
        'Coordinación y gestión del proceso de aprendizaje',
        'Docencia del idioma Inglés',
        'Clases de nivelación y refuerzos',
        'Gestión de estudiantes dentro y fuera de los espacios de aprendizaje'
      ]
    }
  ]

  const contactInfo = [
    { icon: PhoneIcon, label: 'Teléfono', value: '+593 982525365', href: 'tel:+593982525365' },
    { icon: MailIcon, label: 'Email', value: 'mar45pillacela@gmail.com', href: 'mailto:mar45pillacela@gmail.com' },
    { icon: MapPinIcon, label: 'Ubicación', value: 'Quito, Ecuador', href: '#' },
    { icon: GithubIcon, label: 'GitHub', value: 'github.com/martinizin', href: 'https://github.com/martinizin' },
    { icon: LinkedinIcon, label: 'LinkedIn', value: 'linkedin.com/in/himartinjimenez', href: 'https://linkedin.com/in/himartinjimenez/' }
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

  const itemVariants = {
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

  return (
    <section id="education" className="py-20 section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-48 h-48 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-36 h-36 bg-gradient-to-r from-green-500/5 to-cyan-500/5 rounded-full blur-3xl"></div>

      <div className="container-custom">
        {/* Education Section */}
        <motion.div
          className="mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Educación y <span className="gradient-text">Experiencia</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Mi formación académica y experiencia profesional en el desarrollo de software.
            </p>
          </motion.div>

          {/* Education Timeline */}
          <motion.div className="space-y-8 mb-16" variants={itemVariants}>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
                              <div className="text-primary-400">
                  <GraduationCapIcon />
                </div>
              Formación Académica
            </h3>
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className="glass-effect p-6 rounded-xl hover:bg-white/10 transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{edu.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xl font-bold text-white">{edu.title}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        edu.status === 'En curso' ? 'bg-secondary-500/20 text-secondary-300' : 'bg-primary-500/20 text-primary-300'
                      }`}>
                        {edu.status}
                      </span>
                    </div>
                    <p className="text-primary-400 font-medium mb-1">{edu.institution}</p>
                    <p className="text-gray-400 text-sm mb-1">{edu.period}</p>
                    <p className="text-gray-500 text-sm">{edu.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Experience Section */}
          <motion.div className="mb-16" variants={itemVariants}>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <div className="text-secondary-400">
                <AwardIcon />
              </div>
              Experiencia Profesional
            </h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {experience.map((exp, index) => (
                <motion.div
                  key={index}
                  className="glass-effect p-6 rounded-xl hover:bg-white/10 transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <h4 className="text-xl font-bold text-white mb-2">{exp.title}</h4>
                  <p className="text-primary-400 font-medium mb-1">{exp.company}</p>
                  <p className="text-gray-400 text-sm mb-4">{exp.period}</p>
                  <ul className="space-y-2">
                    {exp.tasks.map((task, taskIndex) => (
                      <li key={taskIndex} className="text-gray-300 text-sm flex items-start">
                        <span className="text-primary-400 mr-2">•</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div className="mb-16" variants={itemVariants}>
            <h3 className="text-2xl font-bold text-white mb-8">Certificaciones y Cursos</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  className="glass-effect p-4 rounded-xl hover:bg-white/10 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{cert.icon}</span>
                    <div>
                      <h4 className="text-white font-medium text-sm">{cert.name}</h4>
                      {cert.institution && (
                        <p className="text-gray-400 text-xs">{cert.institution}</p>
                      )}
                      <p className="text-gray-500 text-xs">{cert.year}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Información de Contacto</h3>
            <div className="glass-effect p-8 rounded-2xl">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {contactInfo.map((contact, index) => (
                  <a
                    key={index}
                    href={contact.href}
                    className="flex items-center space-x-4 text-gray-300 hover:text-white transition-colors duration-200 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <div className="text-white">
                        <contact.icon />
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">{contact.label}</div>
                      <div className="font-medium text-sm">{contact.value}</div>
                    </div>
                  </a>
                ))}
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-gray-400 mb-4">
                  ¿Tienes un proyecto en mente? ¡Hablemos!
                </p>
                <a
                  href="mailto:mar45pillacela@gmail.com"
                  className="btn-primary inline-flex items-center space-x-2"
                >
                  <MailIcon />
                  <span>Enviar Mensaje</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education