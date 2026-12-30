import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaSpinner } from 'react-icons/fa';
import { BiErrorCircle } from 'react-icons/bi';
import { toast } from 'react-toastify';

// Import hospital images
import hospitalImg1 from './my image/Art.jpg';
import hospitalImg2 from './my image/Artabut.jpg';
import hospitalImg3 from './my image/contact.png';
import hospitalImg4 from './my image/doc.jpg';
import hospitalImg5 from './my image/history.jpg';
import hospitalImg6 from './my image/home.jpg';
import hospitalImg7 from './my image/last.jpg';
import hospitalImg8 from './my image/piv8.jpg';

// Import DDU Planner images
import dduPlannerImg1 from './my image/DDU Planner.jpg';
import dduPlannerImg2 from './my image/DDU Planner 2.png';

// Import DDU-TRH images
import dduTrhImg1 from './my image/ddu-trh-home.jpg';
import dduTrhImg2 from './my image/ddu-trh-blog.jpg';
import dduTrhImg3 from './my image/ddu-trh-login.jpg';
import dduTrhImg4 from './my image/ddu-trh-dashboard.jpg';

const Projects = () => {
  const [currentHospitalIndex, setCurrentHospitalIndex] = useState(0);
  const [currentPlannerIndex, setCurrentPlannerIndex] = useState(0);
  const [currentDduTrhIndex, setCurrentDduTrhIndex] = useState(0);
  const [loadingStates, setLoadingStates] = useState({});
  const [errorStates, setErrorStates] = useState({});
  const [isAutoPlayEnabled, setIsAutoPlayEnabled] = useState(true);

  const handleImageLoad = (imageId) => {
    setLoadingStates(prev => ({ ...prev, [imageId]: false }));
    setErrorStates(prev => ({ ...prev, [imageId]: false }));
  };

  const handleImageError = (imageId) => {
    setLoadingStates(prev => ({ ...prev, [imageId]: false }));
    setErrorStates(prev => ({ ...prev, [imageId]: true }));
    toast.error(`Failed to load image: ${imageId}`);
  };

  const hospitalImages = [
    { id: 'hospital1', src: hospitalImg1, caption: 'Hospital Main Entrance' },
    { id: 'hospital2', src: hospitalImg2, caption: 'About Section' },
    { id: 'hospital3', src: hospitalImg3, caption: 'Contact Information' },
    { id: 'hospital4', src: hospitalImg4, caption: 'Doctor Profiles' },
    { id: 'hospital5', src: hospitalImg5, caption: 'Hospital History' },
    { id: 'hospital6', src: hospitalImg6, caption: 'Homepage View' },
    { id: 'hospital7', src: hospitalImg7, caption: 'Services Overview' },
    { id: 'hospital8', src: hospitalImg8, caption: 'Patient Care' }
  ];

  const dduPlannerImages = [
    { id: 'planner1', src: dduPlannerImg1, caption: 'Planner Dashboard' },
    { id: 'planner2', src: dduPlannerImg2, caption: 'Schedule View' }
  ];

  const dduTrhImages = [
    { id: 'ddutrth1', src: dduTrhImg1, caption: 'Homepage' },
    { id: 'ddutrth2', src: dduTrhImg2, caption: 'Blog Page' },
    { id: 'ddutrth3', src: dduTrhImg3, caption: 'Login Screen' },
    { id: 'ddutrth4', src: dduTrhImg4, caption: 'Dashboard' }
  ];

  // Auto-rotate images with different intervals for each project
  useEffect(() => {
    if (!isAutoPlayEnabled) return;

    const hospitalTimer = setInterval(() => {
      setCurrentHospitalIndex((prev) => (prev + 1) % hospitalImages.length);
    }, 4000);

    const plannerTimer = setInterval(() => {
      setCurrentPlannerIndex((prev) => (prev + 1) % dduPlannerImages.length);
    }, 5000);

    const dduTrhTimer = setInterval(() => {
      setCurrentDduTrhIndex((prev) => (prev + 1) % dduTrhImages.length);
    }, 6000);

    return () => {
      clearInterval(hospitalTimer);
      clearInterval(plannerTimer);
      clearInterval(dduTrhTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAutoPlayEnabled]);

  // Preload images
  useEffect(() => {
    const preloadImage = (imageObj) => {
      setLoadingStates(prev => ({ ...prev, [imageObj.id]: true }));
      const img = new Image();
      img.src = imageObj.src;
      img.onload = () => handleImageLoad(imageObj.id);
      img.onerror = () => handleImageError(imageObj.id);
    };

    [...hospitalImages, ...dduPlannerImages, ...dduTrhImages].forEach(preloadImage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const projects = [
    {
      id: 1,
      title: 'DDU-TRH Hospital Management System',
      description: 'An integrated hospital management system for Dire Dawa University Teaching and Referral Hospital. Features include patient registration, appointment scheduling, lab management, pharmacy services, and comprehensive dashboards for doctors, nurses, and admin staff.',
      images: dduTrhImages,
      currentImage: dduTrhImages[currentDduTrhIndex],
      code: 'https://github.com/abduu2a/DDU-TRH-management-system',
      technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
      status: 'Under Development'
    },
    {
      id: 2,
      title: 'Art General Hospital',
      description: 'A comprehensive healthcare management website featuring appointment scheduling, patient records, user dashboards for doctors, patients, and admins, lab requests, pharmacy services, and more. Designed to streamline hospital operations with user-friendly interfaces.',
      images: hospitalImages,
      currentImage: hospitalImages[currentHospitalIndex],
      code: 'https://github.com/abduu2a/Art-General-Hospital',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      status: 'Completed'
    },
    {
      id: 3,
      title: 'DDU Planner',
      description: 'A well-designed student schedule management tool for Dire Dawa University, helping students stay organized and on track with their academic schedules.',
      images: dduPlannerImages,
      currentImage: dduPlannerImages[currentPlannerIndex],
      code: 'https://github.com/abduu2a/DDU-Planner',
      technologies: ['React', 'Tailwind CSS', 'Local Storage'],
      status: 'Under Development'
    },
    {
      id: 4,
      title: 'DDU OCS CMS',
      description: 'A Content Management System for DDU One Card Stop. Built with JavaScript and MIT licensed, this system provides efficient content management capabilities.',
      code: 'https://github.com/abduu2a/ddu-ocs-cms',
      technologies: ['JavaScript', 'MIT License'],
      status: 'Completed'
    },
    {
      id: 5,
      title: 'Charity Donation Platform',
      description: 'A donation page for Yedirefrewoch Charity Organization. Includes Ethiopian bank transfer details for Commercial Bank of Ethiopia (CBE) and Berhan Bank, providing a seamless donation experience.',
      code: 'https://github.com/abduu2a/charity-donation',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      status: 'Completed'
    },
    {
      id: 6,
      title: 'DSA Supermarket',
      description: 'A supermarket management system utilizing advanced data structures and algorithms for efficient operations and inventory management.',
      code: 'https://github.com/abduu2a/DSA-Supermarket',
      technologies: ['Data Structures', 'Algorithms'],
      status: 'Completed'
    },
    {
      id: 7,
      title: 'Citizen ID System',
      description: 'A citizen identification system built with Blade templating (Laravel framework) for managing citizen records and identification processes.',
      code: 'https://github.com/abduu2a/citizen_id',
      technologies: ['Laravel', 'Blade', 'PHP'],
      status: 'Completed'
    }
  ];

  const handleProjectClick = (type, title) => {
    toast.info(`Opening ${type} for ${title}...`);
  };

  const handleImageChange = (projectId, index) => {
    setIsAutoPlayEnabled(false);
    if (projectId === 1) {
      setCurrentDduTrhIndex(index);
    } else if (projectId === 2) {
      setCurrentHospitalIndex(index);
    } else if (projectId === 3) {
      setCurrentPlannerIndex(index);
    }
  };

  const handleMouseEnter = () => {
    setIsAutoPlayEnabled(false);
  };

  const handleMouseLeave = () => {
    setIsAutoPlayEnabled(true);
  };

  return (
    <div name='projects' className='w-full min-h-screen bg-gradient-to-b from-background-secondary to-background text-text'>
      <div className='max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='pb-8'
        >
          <p className='text-4xl font-bold inline border-b-4 border-primary'>
            Projects
          </p>
          <p className='py-6 text-text-muted'>Check out some of my recent work</p>
        </motion.div>

        <div className='grid sm:grid-cols-1 md:grid-cols-2 gap-8'>
          {projects.map(({ id, title, description, images, currentImage, code, technologies, status }) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: id * 0.1 }}
              className='bg-background-secondary rounded-lg overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow border border-white/5'
              onMouseEnter={images ? handleMouseEnter : undefined}
              onMouseLeave={images ? handleMouseLeave : undefined}
            >
              {images ? (
                <div className='relative group h-48'>
                  <AnimatePresence mode='wait'>
                    {loadingStates[currentImage?.id] && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className='absolute inset-0 flex items-center justify-center bg-background'
                      >
                        <FaSpinner className='animate-spin text-4xl text-primary' />
                      </motion.div>
                    )}
                    {errorStates[currentImage?.id] ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className='absolute inset-0 flex flex-col items-center justify-center bg-background'
                      >
                        <BiErrorCircle className='text-4xl text-red-500 mb-2' />
                        <p className='text-sm text-text-muted'>Failed to load image</p>
                      </motion.div>
                    ) : (
                      <motion.img
                        key={currentImage?.id}
                        src={currentImage?.src}
                        alt={`${title} - ${currentImage?.caption}`}
                        className='w-full h-48 object-cover object-center'
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                      />
                    )}
                  </AnimatePresence>

                  <motion.div
                    className='absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <motion.div
                      className='absolute bottom-0 left-0 right-0 p-4 text-text'
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className='text-sm font-medium'>{currentImage?.caption}</p>
                    </motion.div>
                  </motion.div>

                  {images && (
                    <div className='absolute top-2 right-2 bg-background/80 px-2 py-1 rounded text-text text-xs border border-white/10'>
                      {(id === 1 ? currentDduTrhIndex : id === 2 ? currentHospitalIndex : currentPlannerIndex) + 1}/{images.length}
                    </div>
                  )}

                  {images && (
                    <div className='absolute bottom-2 right-2 flex gap-1.5 bg-background/80 p-1.5 rounded-full backdrop-blur-sm border border-white/10'>
                      {images.map((_, index) => (
                        <motion.button
                          key={index}
                          onClick={() => handleImageChange(id, index)}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            (id === 1 ? currentDduTrhIndex : id === 2 ? currentHospitalIndex : currentPlannerIndex) === index
                              ? 'bg-primary scale-125'
                              : 'bg-text-muted hover:bg-text hover:scale-110'
                          }`}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          aria-label={`View image ${index + 1} - ${images[index].caption}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className='h-32 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center'>
                  <FaGithub size={48} className='text-primary/50' />
                </div>
              )}

              <div className='p-5'>
                <div className='flex justify-between items-start mb-2'>
                  <h3 className='text-xl font-bold text-text'>{title}</h3>
                  <span className='text-xs bg-primary/20 text-primary px-2 py-1 rounded border border-primary/30'>
                    {status}
                  </span>
                </div>
                <p className='text-text-muted mb-4 text-sm'>{description}</p>

                <div className='flex flex-wrap gap-2 mb-4'>
                  {technologies.map((tech, index) => (
                    <motion.span
                      key={index}
                      className='bg-background border border-white/10 text-text-muted px-2 py-1 rounded text-sm hover:border-primary/30 hover:text-primary transition-all duration-200'
                      whileHover={{ scale: 1.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className='flex justify-end items-center'>
                  <motion.a
                    href={code}
                    target='_blank'
                    rel='noopener noreferrer'
                    onClick={() => handleProjectClick('code', title)}
                    className='text-text-muted hover:text-primary transition-colors flex items-center gap-2 text-sm'
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaGithub size={20} />
                    View on GitHub
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
