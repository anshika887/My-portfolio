import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id="About"
      className='py-20 bg-black text-white'
    >
      <div className='container mx-auto px-6'>
        {/* Heading Section */}
        <div className='text-center mb-12'>
          <h2 className='text-3xl font-bold mb-4'>
            About <span className='text-purple-300'>Me</span>
          </h2>
          <h3 className='text-xl md:text-2xl font-semibold mb-2'>Hello, It's Me</h3>
          <p className='text-gray-400 max-w-2xl mx-auto'>
            Get to know more about my background and passion
          </p>
        </div>

        {/* Content Section: Image + Text */}
        <div className='flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto'>
          
          {/* Image */}
          <div className='md:w-fit rounded-2xl overflow-hidden shadow-lg shadow-purple-500/20'>
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className='w-62 h-72 object-cover '
              src="/profileImg.jpeg"
              alt="profile"
            />
          </div>

          {/* My Journey + Resume Button */}
          <div className='md:w-1/2 text-center md:text-left'>
            <h4 className='text-2xl font-semibold mb-4 text-purple-200'>My Journey</h4>
            <p className='text-gray-400 mb-8 leading-relaxed'>
              Hi, I'm Anshika Soni, a passionate developer skilled in building modern web applications developer dedicated to building visually stunning and user-friendly websites. 
              I love turning complex problems into simple, beautiful, and intuitive designs. 
              My goal is to write clean, efficient code and keep learning new technologies.
            </p>

            {/* Resume Download Button */}
            <a 
              href="/resume.pdf" 
              download="My_Resume.pdf"
              className='inline-block px-8 py-3 bg-purple-600 text-white font-medium rounded-full hover:bg-purple-700 transition-all duration-300 shadow-lg hover:shadow-purple-500/50'
            >
              Download Resume
            </a>
          </div>

        </div>
      </div>
    </motion.div>
  )
}

export default About