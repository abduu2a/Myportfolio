import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = {
    frontend: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS'],
    backend: ['Laravel', 'PHP', 'Python'],
    database: ['PostgreSQL', 'MySQL', 'Supabase'],
    mobile: ['Flutter', 'Dart'],
    tools: ['Git', 'GitHub']
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0
    }
  };

  return (
    <div name='skills' className='w-full min-h-screen bg-gradient-to-b from-background to-background-secondary text-text'>
      <div className='max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full'>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='pb-8'
        >
          <p className='text-4xl font-bold inline border-b-4 border-primary'>
            Skills
          </p>
          <p className='py-6 text-text-muted'>
            Technologies and tools I work with
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'
        >
          {/* Frontend */}
          <motion.div
            variants={itemVariants}
            className='bg-background-secondary p-6 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow border border-white/5'
          >
            <h3 className='text-xl font-bold text-primary mb-4'>Frontend</h3>
            <div className='flex flex-wrap gap-2'>
              {skills.frontend.map((skill, index) => (
                <motion.span
                  key={index}
                  className='bg-background border border-primary/30 text-primary px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition-all duration-200'
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Backend */}
          <motion.div
            variants={itemVariants}
            className='bg-background-secondary p-6 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow border border-white/5'
          >
            <h3 className='text-xl font-bold text-primary mb-4'>Backend</h3>
            <div className='flex flex-wrap gap-2'>
              {skills.backend.map((skill, index) => (
                <motion.span
                  key={index}
                  className='bg-background border border-primary/30 text-primary px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition-all duration-200'
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Database */}
          <motion.div
            variants={itemVariants}
            className='bg-background-secondary p-6 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow border border-white/5'
          >
            <h3 className='text-xl font-bold text-primary mb-4'>Database</h3>
            <div className='flex flex-wrap gap-2'>
              {skills.database.map((skill, index) => (
                <motion.span
                  key={index}
                  className='bg-background border border-primary/30 text-primary px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition-all duration-200'
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Mobile */}
          <motion.div
            variants={itemVariants}
            className='bg-background-secondary p-6 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow border border-white/5'
          >
            <h3 className='text-xl font-bold text-primary mb-4'>Mobile</h3>
            <div className='flex flex-wrap gap-2'>
              {skills.mobile.map((skill, index) => (
                <motion.span
                  key={index}
                  className='bg-background border border-primary/30 text-primary px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition-all duration-200'
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div
            variants={itemVariants}
            className='bg-background-secondary p-6 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow border border-white/5'
          >
            <h3 className='text-xl font-bold text-primary mb-4'>Tools</h3>
            <div className='flex flex-wrap gap-2'>
              {skills.tools.map((skill, index) => (
                <motion.span
                  key={index}
                  className='bg-background border border-primary/30 text-primary px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition-all duration-200'
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Additional Skills */}
          <motion.div
            variants={itemVariants}
            className='bg-background-secondary p-6 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow border border-white/5'
          >
            <h3 className='text-xl font-bold text-primary mb-4'>Development</h3>
            <div className='space-y-2 text-text-muted text-sm'>
              <p>• REST API Design</p>
              <p>• Database Design</p>
              <p>• Version Control</p>
              <p>• Responsive Design</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
