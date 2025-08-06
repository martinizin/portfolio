import React from 'react'
import { motion } from 'framer-motion'

const ThreeJSElements: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large Sphere - Top Left */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full opacity-30"
        animate={{
          y: [-20, 20, -20],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: 'linear-gradient(135deg, #374151 0%, #1f2937 100%)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
        }}
      />

      {/* Twisted Ribbon - Top Right */}
      <motion.div
        className="absolute top-32 right-20 w-20 h-40 opacity-25"
        animate={{
          y: [-15, 15, -15],
          rotateY: [0, 360],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-full h-full bg-gradient-to-b from-gray-600 to-gray-800 transform rotate-12"
             style={{
               clipPath: 'polygon(0% 0%, 100% 10%, 90% 100%, 10% 90%)',
               boxShadow: '0 15px 30px rgba(0, 0, 0, 0.2)',
             }}
        />
      </motion.div>

      {/* Crystal/Diamond Shape - Center Left */}
      <motion.div
        className="absolute top-1/2 left-20 w-24 h-24 opacity-20"
        animate={{
          y: [-25, 25, -25],
          rotateZ: [0, 180, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-600 transform rotate-45"
             style={{
               clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
               boxShadow: '0 10px 20px rgba(59, 130, 246, 0.3)',
             }}
        />
      </motion.div>

      {/* Curved Paper - Bottom Left */}
      <motion.div
        className="absolute bottom-40 left-32 w-28 h-36 opacity-30"
        animate={{
          y: [-10, 10, -10],
          rotateX: [0, 15, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-500 transform perspective-1000"
             style={{
               borderRadius: '20px 5px 20px 5px',
               boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
               transform: 'rotateX(15deg) rotateY(-10deg)',
             }}
        />
      </motion.div>

      {/* Spiral Ring - Center Right */}
      <motion.div
        className="absolute top-1/3 right-32 w-36 h-36 opacity-25"
        animate={{
          rotateZ: [0, 360],
          y: [-20, 20, -20],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="w-full h-full border-4 border-gray-600 rounded-full relative">
          <div className="absolute inset-4 border-4 border-gray-500 rounded-full">
            <div className="absolute inset-4 border-4 border-gray-400 rounded-full">
              <div className="absolute inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-50"></div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Cube - Bottom Right */}
      <motion.div
        className="absolute bottom-32 right-20 w-20 h-20 opacity-30"
        animate={{
          y: [-15, 15, -15],
          rotateX: [0, 360],
          rotateY: [0, 180],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-700 transform"
             style={{
               boxShadow: '0 20px 40px rgba(99, 102, 241, 0.2)',
               borderRadius: '4px',
             }}
        />
      </motion.div>

      {/* Abstract Twisted Form - Top Center */}
      <motion.div
        className="absolute top-24 left-1/2 transform -translate-x-1/2 w-16 h-32 opacity-20"
        animate={{
          y: [-30, 30, -30],
          rotateY: [0, 180, 360],
          scaleY: [1, 1.2, 1],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-full h-full bg-gradient-to-t from-emerald-500 to-cyan-500 transform"
             style={{
               borderRadius: '50% 50% 0 0',
               clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
             }}
        />
      </motion.div>

      {/* Flowing Ribbon - Bottom Center */}
      <motion.div
        className="absolute bottom-20 left-1/3 w-40 h-8 opacity-25"
        animate={{
          x: [-20, 20, -20],
          rotateZ: [0, 10, -10, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-full h-full bg-gradient-to-r from-pink-500 to-orange-500 transform"
             style={{
               borderRadius: '20px',
               clipPath: 'polygon(0% 20%, 60% 20%, 100% 0%, 100% 80%, 40% 80%, 0% 100%)',
             }}
        />
      </motion.div>
    </div>
  )
}

export default ThreeJSElements