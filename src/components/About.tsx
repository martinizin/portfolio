import React from 'react'
import { motion } from 'framer-motion'
import { Star, Award, Users, TrendingUp } from 'lucide-react'

const About: React.FC = () => {
  const skills = [
    { name: 'Frontend Development', icon: '💻', progress: 90 },
    { name: 'Backend Development', icon: '⚙️', progress: 85 },
    { name: 'JavaScript & Python', icon: '🐍', progress: 88 },
    { name: 'Angular & Node.js', icon: '🅰️', progress: 85 },
    { name: 'Bases de Datos', icon: '🗄️', progress: 80 },
  ]

  const stats = [
    { icon: Users, value: '3+', label: 'Años Experiencia' },
    { icon: Award, value: 'Scrum', label: 'Master Certified' },
    { icon: TrendingUp, value: 'B2', label: 'Inglés Cambridge' },
    { icon: Star, value: '10+', label: 'Tecnologías' },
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
    <section id="about" className="py-20 section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg opacity-5 transform rotate-12"></div>
      <div className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-5"></div>

      <div className="container-custom">
        <motion.div
          className="grid lg:grid-cols-2 gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div variants={itemVariants}>
              {/* Experience Badge */}
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Star className="w-4 h-4 fill-current" />
                <span>Tecnólogo en Desarrollo de Software</span>
              </div>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
              variants={itemVariants}
            >
              Sobre{' '}
              <span className="gradient-text">Mí</span>
            </motion.h2>

            <motion.p
              className="text-xl text-gray-300 leading-relaxed"
              variants={itemVariants}
            >
              Tecnólogo en desarrollo de software con experiencia en desarrollo web backend y frontend, control y mantenimiento de equipos de cómputo. Comprometido en mantener un aprendizaje continuo y aplicar tecnologías para ofrecer soluciones óptimas, enfocado principalmente en proyectos con innovación y enfoque social.
            </motion.p>

            {/* Skills Progress */}
            <motion.div className="space-y-6" variants={itemVariants}>
              {skills.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{skill.icon}</span>
                      <span className="text-white font-medium">{skill.name}</span>
                    </div>
                    <span className="text-primary-400 font-medium">{skill.progress}%</span>
                  </div>
                                      <div className="w-full bg-gray-800 rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.progress}%` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      viewport={{ once: true }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 gap-6 pt-8"
              variants={itemVariants}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="glass-effect p-6 rounded-xl text-center">
                  <stat.icon className="w-8 h-8 text-primary-400 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Visual Elements */}
          <motion.div
            className="relative"
            variants={itemVariants}
          >
            {/* Main Card */}
            <div className="glass-effect p-8 rounded-2xl relative z-10">
                              <div className="text-center space-y-6">
                <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mx-auto flex items-center justify-center text-2xl font-bold">
                  💻
                </div>
                <h3 className="text-2xl font-bold text-white">Desarrollador de Software</h3>
                <p className="text-gray-300">
                  Experiencia como Scrum Master y en implementación de CRUDs, métodos de pago, diseño de mockups y desarrollo de interfaces. Actualmente estudiando Ingeniería de Software en UDLA.
                </p>
                <div className="flex justify-center space-x-4">
                  <div className="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">JS</span>
                  </div>
                  <div className="w-12 h-12 bg-secondary-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">PY</span>
                  </div>
                  <div className="w-12 h-12 bg-accent-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">NG</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl opacity-80"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-80"
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About