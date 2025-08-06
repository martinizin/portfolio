import React from 'react'
import { ArrowUp, Heart } from 'lucide-react'

const Footer: React.FC = () => {
  const footerLinks = {
    'Navigation': ['About', 'Projects', 'Contact', 'Resume'],
    'Technologies': ['React', 'Node.js', 'TypeScript', 'Python'],
    'Services': ['Web Development', 'API Development', 'UI/UX Design', 'Consulting'],
    'Connect': ['GitHub', 'LinkedIn', 'Email', 'WhatsApp']
  }

  const socialLinks = [
    { name: 'GitHub', url: '#' },
    { name: 'LinkedIn', url: '#' },
    { name: 'Twitter', url: '#' },
    { name: 'Email', url: '#' },
    { name: 'WhatsApp', url: '#' }
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gray-950 border-t border-gray-800">
      {/* Main Footer Content */}
      <div className="section-padding py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-6">
                          <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white text-lg">
                💻
              </div>
              <span className="text-2xl font-bold text-white">Portfolio</span>
            </div>
            
            <p className="text-gray-400 leading-relaxed max-w-md">
              Full-stack developer passionate about creating innovative web solutions 
              and delivering exceptional user experiences.
            </p>
              
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 hover:scale-110"
                    aria-label={social.name}
                  >
                    <span className="text-sm font-medium">{social.name[0]}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Links Sections */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-4">
                <h3 className="text-white font-semibold text-lg">{category}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-gray-800">
        <div className="section-padding py-12">
          <div className="container-custom">
            <div className="glass-effect p-8 rounded-2xl">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Let's Connect</h3>
                  <p className="text-gray-400">
                    Interested in working together? Drop me a message and let's discuss your project.
                  </p>
                </div>
                <div className="flex space-x-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-200"
                  />
                  <button className="btn-primary px-8 py-3 whitespace-nowrap">
                    Get In Touch
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="section-padding py-6">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <span>© 2024 Portfolio. Made with</span>
                <Heart className="w-4 h-4 text-red-500 fill-current" />
                <span>and lots of coffee</span>
              </div>
              
              <div className="flex items-center space-x-6">
                <span className="text-gray-400 text-sm">
                  Built with React & TypeScript
                </span>
                <button
                  onClick={scrollToTop}
                  className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 hover:scale-110"
                  aria-label="Scroll to top"
                >
                  <ArrowUp className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Background Elements */}
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-2xl"></div>
      <div className="absolute bottom-32 right-20 w-32 h-32 bg-gradient-to-r from-green-500/5 to-cyan-500/5 rounded-full blur-2xl"></div>
    </footer>
  )
}

export default Footer