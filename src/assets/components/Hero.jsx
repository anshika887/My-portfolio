import React from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      id="about"
      className='min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-rr from-[#1a1a1a] via-[#2d2d2d]  to-[#1a1a1a]'
    >
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        {/* LEFT TEXT */}
        <div className="md:w-1/2 mb-10 md:md-0">
          <h1 className='text-4xl md:text-6xl  text-white font-bold mb-4'>
                        Web <span className='text-purple-300'>Developer</span> 
                    </h1>
                    <h2 className='text-1xl md:text-4xl text-white font-semibold mb-4'>Hello It's, Me
                    </h2>
                    <h2 className='text-3xl md:text-5xl text-white font-semibold mb-6'>Anshika Soni
                    </h2>
                    <p className='text-1.5xl  text-white md:text-1.5xl'>Transforming ideas into digital experiences through clean code, 
                        resposive layouts, and optimized solutions for websites that truly perform.</p>
            
          {/* Buttons */}
          <div className="mt-6 flex gap-4">
             <a 
              href="/resume.pdf" 
              download="My_Resume.pdf" >
            <button className="px-6 py-2 bg-blue-500 rounded-md hover:bg-blue-700 transition">
              View Resume
            </button>
            </a>
            

            <a 
             href="#contact"
             className="px-6 py-2 border border-gray-400 rounded-md text-white hover:bg-white hover:text-black transition inline-block" >
            Contact Me
            </a>
          </div>
          
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/profileImg.jpeg"
            alt="profile"
            className="w-60 h-60 md:w-80 md:h-80 rounded-full object-cover border-4 border-blue-400"
          />
        </div>

      </div>
    </motion.section>
  )
}

export default Hero