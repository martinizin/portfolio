import React from 'react'
import { motion } from 'framer-motion'
import {
  siHtml5,
  siCss,
  siCplusplus,
  siJavascript,
  siPython,
  siDocker,
  siAngular,
  siPostgresql,
  siNodedotjs,
  siMysql,
  siGit,
  siGithub,
  siScrumalliance
} from 'simple-icons/icons'

const iconMap: Record<string, any> = {
  html5: siHtml5,
  css3: siCss,
  cplusplus: siCplusplus,
  javascript: siJavascript,
  python: siPython,
  docker: siDocker,
  angular: siAngular,
  postgresql: siPostgresql,
  nodejs: siNodedotjs,
  mysql: siMysql,
  git: siGit,
  github: siGithub,
  scrum: siScrumalliance,
}

const Skills: React.FC = () => {
  const skills = [
    { name: 'HTML', icon: 'html5' },
    { name: 'CSS', icon: 'css3' },
    { name: 'C++', icon: 'cplusplus' },
    { name: 'JavaScript', icon: 'javascript' },
    { name: 'Python', icon: 'python' },
    { name: 'Docker', icon: 'docker' },
    { name: 'Angular', icon: 'angular' },
    { name: 'SQL', icon: 'postgresql' },
    { name: 'Node.js', icon: 'nodejs' },
    { name: 'MySQL', icon: 'mysql' },
    { name: 'Git', icon: 'git' },
    { name: 'GitHub', icon: 'github' },
    { name: 'Scrum', icon: 'scrum' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  }

  return (
    <section id="skills" className="py-16 section-padding relative overflow-hidden">
      {/* Background Elements - Colores Chakra UI */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-teal-500/3 to-emerald-500/3 rounded-full blur-2xl"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-emerald-500/3 to-teal-400/3 rounded-full blur-2xl"></div>

      <div className="container-custom">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-4">
            Mis <span className="font-medium text-teal-400">Habilidades</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Tecnologías y herramientas que domino para crear soluciones innovadoras y eficientes.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skills.map((skill) => {
            const icon = iconMap[skill.icon]
            if (!icon) return null
            return (
              <motion.div
                key={skill.name}
                className="group p-4 rounded-lg border border-gray-800/30 hover:border-teal-500/30 hover:bg-gray-900/20 transition-all duration-300"
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="text-center space-y-3">
                  {/* Icon */}
                  <div className="group-hover:scale-105 transition-transform duration-300 flex justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-10 h-10 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ color: `#${icon.hex}` }}
                      aria-label={skill.name}
                    >
                      <path d={icon.path} />
                    </svg>
                  </div>
                  {/* Skill Name */}
                  <h3 className="text-gray-300 font-medium text-sm group-hover:text-white transition-colors duration-300">{skill.name}</h3>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Additional Info - Colores Chakra UI */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="border border-gray-800/30 rounded-xl p-6 max-w-3xl mx-auto bg-gray-900/10">
            <h3 className="text-xl font-medium text-white mb-3">Siempre Aprendiendo</h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              Como desarrollador, creo firmemente en el aprendizaje continuo. Estas habilidades representan mi experiencia actual, 
              pero siempre estoy explorando nuevas tecnologías y metodologías para mantenerme actualizado.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="bg-teal-500/10 text-teal-400 px-3 py-1 rounded-full text-sm border border-teal-500/20">
                Frontend
              </span>
              <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-sm border border-emerald-500/20">
                Backend
              </span>
              <span className="bg-teal-400/10 text-teal-300 px-3 py-1 rounded-full text-sm border border-teal-400/20">
                DevOps
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills