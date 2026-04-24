import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  const skills = [
    {
      title: "Frontend Development",
      description: "Building responsive and interactive web applications.",
      // आइकन की ज़रूरत नहीं है तो इसे खाली छोड़ा है
      tags: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"]
    },
    {
      title: "Backend Development",
      description: "Managing server-side logic and database structures.",
      tags: ["Python", "PHP", "SQL", "MySQL"]
    },
    {
      title: "Design Tools",
      description: "Creating clean and modern user interface designs.",
      tags: ["Figma", "Canva", "Adobe XD"]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='Skills'
      className='py-35 bg-black text-white'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center mb-4'>
          My <span className='text-purple-300'>Skills</span>
        </h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
          Technologies I work with to bring ideas to life
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto'>
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className='bg-zinc-900 rounded-2xl p-6 hover:scale-105 transition duration-300 cursor-pointer border border-zinc-800 hover:border-purple-500/50 shadow-lg'
            >
              <div className='mb-4'>
                <h3 className='text-xl font-semibold text-purple-200'>{skill.title}</h3>
              </div>
              <p className='text-gray-400 mb-6 text-sm'>{skill.description}</p>
              
              <div className='flex flex-wrap gap-2'>
                {skill.tags.map((tech) => (
                  <span 
                    key={tech} 
                    className='px-3 py-1 bg-purple-900/20 text-purple-300 rounded-full text-xs border border-purple-500/10'
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Skills