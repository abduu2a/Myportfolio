import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { toast } from 'react-toastify';
import { HiArrowNarrowRight } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdWavingHand } from 'react-icons/md';
import profilePic from './my image/Abdul Fetah.png';

const Hero = () => {
  useEffect(() => {
    toast.success('Welcome to my portfolio!', {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  }, []);

  return (
    <div name="home" className='w-full h-screen bg-gradient-to-b from-background via-background-secondary to-background'>
      <div className='max-w-screen-lg mx-auto flex flex-col-reverse md:flex-row items-center justify-center h-full px-4 gap-8'>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className='flex flex-col justify-center flex-1'
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-4"
          >
            <h3 className='text-text-muted text-xl flex items-center gap-2'>
              Hello, I'm <MdWavingHand className="text-primary animate-wave" />
            </h3>
            <h2 className='text-4xl sm:text-7xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent py-2'>
              Abdulfetah Jemal
            </h2>
            <h3 className='text-4xl sm:text-5xl font-bold text-text-muted flex flex-col sm:flex-row items-start sm:items-center gap-2'>
              <span>Full Stack</span>
              <span className="text-text">Developer</span>
            </h3>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className='text-text-muted py-4 max-w-md text-lg'
          >
            I'm a Software Engineering student and Full-Stack Developer passionate about building
            modern web applications and mobile solutions using React, Next.js, Laravel, and Flutter.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <Link
              to='projects'
              smooth
              duration={500}
              className='group text-text w-fit px-6 py-3 my-2 flex items-center rounded-lg bg-gradient-to-r from-primary to-secondary cursor-pointer hover:scale-105 duration-200 shadow-lg shadow-primary/20 hover:shadow-primary/40'
            >
              View Projects
              <span className='group-hover:rotate-90 duration-300'>
                <HiArrowNarrowRight size={25} className='ml-1' />
              </span>
            </Link>

            <Link
              to='contact'
              smooth
              duration={500}
              className='text-text-muted border-2 border-primary text-primary px-6 py-3 my-2 rounded-lg hover:bg-primary hover:text-white transition-all duration-200'
            >
              Contact Me
            </Link>

            <div className="flex items-center gap-4 ml-2">
              <motion.a
                href="https://github.com/abduu2a"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-primary hover:scale-110 duration-200 p-2 rounded-full hover:bg-background-secondary"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.9 }}
                title="Visit my GitHub profile"
              >
                <FaGithub size={30} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/abdulfetah-jemal-b1a407240"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-primary hover:scale-110 duration-200 p-2 rounded-full hover:bg-background-secondary"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.9 }}
                title="Connect with me on LinkedIn"
              >
                <FaLinkedin size={30} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className='relative md:w-1/2 w-3/4'
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-40 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            <div className="relative ring-4 ring-background-secondary rounded-full">
              <img
                src={profilePic}
                alt="Abdulfetah Jemal"
                className='rounded-full w-full object-cover shadow-2xl shadow-primary/20 hover:shadow-primary/40 transition duration-300'
                style={{ aspectRatio: '1/1' }}
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
