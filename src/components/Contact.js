import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

const Contact = () => {
  return (
    <div name="contact" className="w-full min-h-screen bg-gradient-to-b from-background to-background-secondary text-text py-20">
      <div className="max-w-screen-lg mx-auto p-4 flex flex-col justify-center w-full h-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="pb-8"
        >
          <h2 className="text-4xl font-bold inline border-b-4 border-primary">
            Contact
          </h2>
          <p className="py-6 text-text-muted">Get in touch with me</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center justify-center"
        >
          <div className="bg-background-secondary p-8 rounded-lg shadow-lg border border-white/5 max-w-2xl w-full">
            <p className="text-text-muted text-center mb-8 text-lg">
              I'm currently open to new opportunities and collaborations. Feel free to reach out!
            </p>

            <div className="grid md:grid-cols-1 gap-6">
              <motion.a
                href="mailto:abdulfetaj00@gmail.com"
                className="flex items-center gap-4 p-4 bg-background rounded-lg border border-white/5 hover:border-primary/50 transition-all duration-200 group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                  <FaEnvelope size={24} className="text-primary" />
                </div>
                <div>
                  <p className="text-text font-semibold">Email</p>
                  <p className="text-text-muted text-sm">abdulfetaj00@gmail.com</p>
                </div>
              </motion.a>

              <motion.a
                href="tel:+251982421421"
                className="flex items-center gap-4 p-4 bg-background rounded-lg border border-white/5 hover:border-primary/50 transition-all duration-200 group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                  <FaPhone size={24} className="text-primary" />
                </div>
                <div>
                  <p className="text-text font-semibold">Phone</p>
                  <p className="text-text-muted text-sm">+251 982 421 421</p>
                </div>
              </motion.a>

              <motion.a
                href="https://github.com/abduu2a"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-background rounded-lg border border-white/5 hover:border-primary/50 transition-all duration-200 group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                  <FaGithub size={24} className="text-primary" />
                </div>
                <div>
                  <p className="text-text font-semibold">GitHub</p>
                  <p className="text-text-muted text-sm">github.com/abduu2a</p>
                </div>
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/abdulfetah-jemal-b1a407240"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-background rounded-lg border border-white/5 hover:border-primary/50 transition-all duration-200 group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                  <FaLinkedin size={24} className="text-primary" />
                </div>
                <div>
                  <p className="text-text font-semibold">LinkedIn</p>
                  <p className="text-text-muted text-sm">linkedin.com/in/abdulfetah-jemal-b1a407240</p>
                </div>
              </motion.a>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 text-center"
            >
              <motion.a
                href="mailto:abdulfetaj00@gmail.com"
                className="inline-block bg-gradient-to-r from-primary to-secondary text-text px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Me a Message
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
