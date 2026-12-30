import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaBriefcase } from 'react-icons/fa';
import { IoSchool } from 'react-icons/io5';

const About = () => {
  return (
    <div name='about' className='w-full min-h-screen bg-gradient-to-b from-background-secondary to-background text-text py-16'>
      <div className='max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='pb-8'
        >
          <p className='text-4xl font-bold inline border-b-4 border-primary'>
            About Me
          </p>
        </motion.div>

        <div className='grid md:grid-cols-2 gap-8'>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='text-lg'
          >
            <div className='flex items-start gap-3 mb-6'>
              <FaCode className='text-2xl text-primary mt-1 flex-shrink-0' />
              <p className='text-text-muted'>
                I'm <span className='text-text font-semibold'>Abdulfetah Jemal</span>, a Software Engineering student
                at Dire Dawa University and a Full-Stack Developer passionate about building
                modern web applications and mobile solutions.
              </p>
            </div>

            <div className='flex items-start gap-3 mb-6'>
              <IoSchool className='text-2xl text-primary mt-1 flex-shrink-0' />
              <p className='text-text-muted'>
                Currently pursuing my degree at <span className='text-text font-semibold'>Dire Dawa University</span>,
                focusing on Software Engineering principles and actively applying theoretical knowledge
                through practical projects.
              </p>
            </div>

            <div className='flex items-start gap-3 mb-6'>
              <FaBriefcase className='text-2xl text-primary mt-1 flex-shrink-0' />
              <p className='text-text-muted'>
                <span className='text-text font-semibold'>Internship Experience:</span><br />
                American Corner, Dire Dawa<br />
                <span className='text-sm text-text-muted'>February 15 – June 21, 2025</span>
              </p>
            </div>

            <div className='flex items-start gap-3'>
              <FaLaptopCode className='text-2xl text-primary mt-1 flex-shrink-0' />
              <p className='text-text-muted'>
                I believe in innovation, efficiency, and creating technology that makes a difference.
                I'm always learning, building, and striving for excellence in every project I undertake.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className='grid grid-cols-1 gap-4'
          >
            <div className='bg-background-secondary p-6 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow border border-white/5'>
              <h3 className='text-xl font-bold text-primary mb-4'>Education</h3>
              <div className='text-text-muted'>
                <p className='text-text font-semibold mb-2'>Dire Dawa University</p>
                <p className='text-sm'>Software Engineering</p>
                <p className='text-sm text-text-muted'>Currently Enrolled</p>
              </div>
            </div>

            <div className='bg-background-secondary p-6 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow border border-white/5'>
              <h3 className='text-xl font-bold text-primary mb-4'>Internship</h3>
              <div className='text-text-muted'>
                <p className='text-text font-semibold mb-2'>American Corner, Dire Dawa</p>
                <p className='text-sm'>Software Development Intern</p>
                <p className='text-sm text-text-muted'>February 15 – June 21, 2025</p>
              </div>
            </div>

            <div className='bg-background-secondary p-6 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow border border-white/5'>
              <h3 className='text-xl font-bold text-primary mb-4'>Focus Areas</h3>
              <div className='space-y-2 text-text-muted'>
                <p>• Full-Stack Web Development</p>
                <p>• Mobile Application Development</p>
                <p>• Modern UI/UX Design</p>
                <p>• Database Management</p>
                <p>• API Development</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
