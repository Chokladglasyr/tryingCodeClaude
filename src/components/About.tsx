'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold gradient-text mb-4">About Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="gradient-bg rounded-3xl p-8 h-96 flex items-center justify-center text-white text-6xl">
              👨‍💻
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-600 leading-relaxed">
              I&apos;m a passionate fullstack developer with experience in building scalable web applications. 
              I love working with modern technologies and frameworks to create solutions that make a difference.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              When I&apos;m not coding, you can find me exploring new technologies, contributing to open-source projects, 
              or sharing knowledge with the developer community. I believe in writing clean, maintainable code 
              and creating exceptional user experiences.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              I&apos;m always excited to take on new challenges and collaborate with teams to build amazing products.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-8">
              <div className="bg-white rounded-lg p-4 shadow-md">
                <div className="text-2xl font-bold gradient-text">3+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md">
                <div className="text-2xl font-bold gradient-text">20+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md">
                <div className="text-2xl font-bold gradient-text">10+</div>
                <div className="text-gray-600">Technologies</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}