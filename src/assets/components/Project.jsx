import React from "react";
import { motion } from "framer-motion";

const Project = () => {
  return (
    <section id="project" className=" bg-black py-20 text-white">
      
      {/* CONTAINER */}
      <div className="max-w-6xl mx-auto px-10">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-9">
          My <span className="text-3xl font-bold text-purple-300">Projects</span>
        </h2>

        {/* MAIN BOX */}
        <div className="bg-zinc-900 rounded-2xl p-6 hover:scale-105 transition duration-300 cursor-pointer border border-zinc-800 hover:border-purple-500/50 shadow-lg">

          <div className="flex flex-col md:flex-row items-center justify-between gap-18 md:w-fit rounded-2xl overflow-hidden shadow-lg shadow-purple-500/50">

            {/* LEFT SIDE (FIXED ALIGNMENT) */}
            <div className="flex items-center justify-center gap-6">

              {/* Register Image */}
              <motion.img
                src="/register.png"
                alt="register"
                className="w-55 h-65  rounded-xl shadow-lg"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              />
              {/* Login Image */}
              <motion.img
                src="/login.png"
                alt="login"
                className="w-62 h-auto rounded-xl shadow-lg"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
              />

            </div>

            {/* RIGHT SIDE */}
            <motion.div
              className="max-w-md text-center md:text-left"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
            > <h2 className="text-3xl space-x-3 font-semibold text-center mb-6">
          VocAdmy Website
        </h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                VocAdmy is a responsive e-learning platform designed to provide a
                simple, user-friendly and interactive experience for exploring
                educational content.
              </p>

              {/* PREVIEW IMAGE */}
              <img
                src="/preview.png"
                alt="preview"
                className="rounded-xl mb-6 shadow-lg w-full "
              />

              {/* BUTTON */}
              <a href="http://127.0.0.1:5501/project_based/index1.html" target="_blank" rel="noreferrer">
                <button className='px-6 py-1.5 bg-blue-500 rounded-md hover:bg-blue-700 transition'>
                  LIVE DEMO
                </button>
              </a>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default Project;