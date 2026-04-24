import React from "react";
import { motion } from "framer-motion";
import { useForm, ValidationError } from '@formspree/react';

const Contact = () => {
 
  const [state, handleSubmit] = useForm("mykllgao");

  
  if (state.succeeded) {
    return (
      <section id="contact" className="bg-black text-white py-20 flex items-center justify-center min-h-[400px]">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          className="text-center p-8 bg-gray-900 rounded-2xl shadow-xl border border-purple-500"
        >
          <h2 className="text-2xl font-bold text-purple-300 mb-2">Thankyou</h2>
          <p>Your message has been received. I will get back to you soon.</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 text-sm text-blue-400 underline"
          >
            Go Back
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="contact" className="bg-black text-white py-20">
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Contact <span className="text-purple-300">Me</span>
        </motion.h2>

        {/* MAIN BOX */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-gray-900 rounded-2xl p-8 shadow-xl flex flex-col md:flex-row 
          items-center justify-between gap-10 mx-auto overflow-hidden shadow-purple-500/20"
        >
          <div className="grid md:grid-cols-2 gap-10 w-full">
            
            {/* LEFT SIDE INFO */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">Get in Touch</h3>
              <p className="text-gray-300">
                If you have any questions or want to work together, feel free to contact me.
              </p>

              <div className="text-gray-300 space-y-2">
                <p>📧 Email: anshikasoni19832@email.com</p>
                <p>📞 Phone: +91 9302148887</p>
                <p>📍 Location: Madhya Pradesh, India</p>
              </div>

              {/* Social Icons */}
              <div className="flex justify-center md:justify-start gap-4 mt-4">
                <a href="https://www.linkedin.com/in/anshika-soni-37b523346" target="_blank" rel="noreferrer">
                  <img src="/linkedin (1).png" alt="linkedin" className="w-9 h-9 rounded-full hover:scale-110 transition" />
                </a>
                <a href="https://www.facebook.com/profile.php?id=61577060260593" target="_blank" rel="noreferrer">
                  <img src="/fb.webp" alt="Facebook" className="w-9 h-9 rounded-full hover:scale-110 transition" />
                </a>
                <a href="https://instagram.com._" target="_blank" rel="noreferrer">
                  <img src="/in.webp" alt="Instagram" className="w-9 h-9 rounded-full hover:scale-110 transition" />
                </a>
                <a href="#" target="_blank" rel="noreferrer">
                  <img src="/x.png" alt="Twitter" className="w-9 h-9 rounded-full hover:scale-110 transition" />
                </a>
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full p-3 rounded-lg bg-gray-950 border border-gray-600 focus:border-purple-500 focus:outline-none text-white"
                />
              </div>

              <div>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  className="w-full p-3 rounded-lg bg-gray-950 border border-gray-600 focus:border-purple-500 focus:outline-none text-white"
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-300 text-xs mt-1" />
              </div>

              <div>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Your Message"
                  required
                  className="w-full p-3 rounded-lg bg-gray-950 border border-gray-600 focus:border-purple-500 focus:outline-none text-white"
                ></textarea>
                <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-300 text-xs mt-1" />
              </div>

              <button
                type="submit"
                disabled={state.submitting}
                className="w-35 px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition disabled:bg-gray-700 disabled:cursor-not-allowed"
              >
                {state.submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;