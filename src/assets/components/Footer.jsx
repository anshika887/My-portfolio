import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-gray-300 py-8">

      {/* CONTAINER */}
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">

          {/* LEFT - NAME */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Anshika Soni
            </h2>
            <p className="text-sm">
              Frontend Developer passionate about building modern and responsive web applications.
            </p>
          </div>

          {/* RIGHT - SOCIAL */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Connect Me
            </h3>

            <div className="flex justify-center md:justify-start gap-4">
              <a href="https://www.linkedin.com/in/anshika-soni-37b523346?utm_source=share_via&utm_content=profile&utm_medium=member_android/" 
              target="_blank" rel="noreferrer" className="hover:text-purple-400">
                <img
            src="/linkedin (1).png"
            alt="linkedin"
            className="w-9 h-9 rounded-full"
          />
              </a>          
              <a href="https://www.facebook.com/profile.php?id=61577060260593&mibextid=ZbWKwL" target="_blank" rel="noreferrer" className="hover:text-purple-400">
                <img
            src="/fb.webp"
            alt="Facebook"
            className="w-9 h-9 rounded-full"
          />
              </a>
              <a href="https://www.instagram.com/_.anshika._.saraf._?igsh=MWthYzR1bmdhazF3Ng==" target="_blank" rel="noreferrer" className="hover:text-purple-400">
                <img
            src="/in.webp"
            alt="Facebook"
            className="w-9 h-9 rounded-full"
          />
              </a>
              <a href="https://www.instagram.com/_.anshika._.saraf._?igsh=MWthYzR1bmdhazF3Ng==" target="_blank" rel="noreferrer" className="hover:text-purple-400">
                <img
            src="x.png"
            alt="Twitter"
            className="w-9 h-9 rounded-full"
          />
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM LINE */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="border-t border-gray-600 mt-8 pt-6 text-center text-sm"
        >
          © {new Date().getFullYear()} Anshika Soni. All rights reserved.
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;
