import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Phone, MapPin, Check, AlertCircle } from 'lucide-react'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const contactInfo = [
    {
      icon: Phone,
      label: 'Teléfono',
      value: '+593 982525365',
      href: 'tel:+593982525365'
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'mar45pillacela@gmail.com',
      href: 'mailto:mar45pillacela@gmail.com'
    },
    {
      icon: MapPin,
      label: 'Ubicación',
      value: 'Quito, Ecuador',
      href: '#'
    }
  ]

  const socialLinks = [
    {
      icon: 'GitHub',
      label: 'GitHub',
      value: 'github.com/martinizin',
      href: 'https://github.com/martinizin'
    },
    {
      icon: 'LinkedIn',
      label: 'LinkedIn',
      value: 'linkedin.com/in/himartinjimenez',
      href: 'https://linkedin.com/in/himartinjimenez'
    }
  ]

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Reset form on success
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitStatus('success')
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section id="contact" className="py-16 section-padding relative overflow-hidden">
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
            <span className="font-medium text-teal-400">Contacto</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            ¿Tienes un proyecto en mente? ¡Hablemos!
          </p>
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Contact Information */}
          <motion.div 
            className="border border-teal-500/20 rounded-xl p-8 mb-8 bg-gray-900/10"
            variants={itemVariants}
          >
            <div className="grid md:grid-cols-3 gap-6">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-center space-x-4 text-white hover:text-teal-400 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">{info.label}</div>
                    <div className="font-medium">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="grid md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-gray-800/30">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 text-white hover:text-teal-400 transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <div className="w-6 h-6 text-white font-bold text-sm">{social.icon === 'GitHub' ? 'GH' : 'IN'}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">{social.label}</div>
                    <div className="font-medium">{social.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div 
            className="text-center"
            variants={itemVariants}
          >
            <p className="text-white text-lg mb-6">¿Tienes un proyecto en mente? ¡Hablemos!</p>
            <a
              href="mailto:mar45pillacela@gmail.com"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform duration-200"
            >
              <Mail className="w-5 h-5" />
              <span>Enviar Mensaje</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact