import { faFacebook, faInstagram, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'; // Added an arrow for the button
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  // Framer motion variants for the parent container (orchestrates the stagger)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delay of 0.2s between each column animating in
      },
    },
  };

  // Framer motion variants for individual columns
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <footer className='bg-black text-white py-12 px-10 md:px-20'>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className='grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 max-w-7xl mx-auto'
      >
        {/* ABOUT US */}
        <motion.div variants={itemVariants}>
          <h4 className='font-bold text-xl tracking-wider mb-6 relative inline-block'>
            ABOUT US
            <span className="absolute left-0 -bottom-2 w-1/2 h-1 bg-amber-400"></span>
          </h4>
          <p className='text-justify text-gray-400 leading-relaxed'>
            We believe books are more than just pages — they are windows into new worlds, teachers of wisdom, and companions for life. Our journey began with a passion for storytelling and a mission to make reading accessible, enjoyable, and inspiring for everyone.
          </p>
        </motion.div>

        {/* NEWSLETTER */}
        <motion.div variants={itemVariants} className='md:justify-self-center'>
          <h4 className='font-bold text-xl tracking-wider mb-6 relative inline-block'>
            NEWSLETTER
            <span className="absolute left-0 -bottom-2 w-1/2 h-1 bg-amber-400"></span>
          </h4>
          <p className='text-gray-400 mb-5'>
            Stay updated with our latest <br className="hidden md:block" /> trends and releases.
          </p>
          <div className='flex mt-2 w-full max-w-sm'>
            <input 
              className='w-full placeholder-gray-500 text-black bg-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-amber-400' 
              type="email" 
              placeholder='Enter your email' 
            />
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='bg-amber-400 text-black px-5 py-2 rounded-r-md font-bold hover:bg-amber-500 transition-colors'
            >
              <FontAwesomeIcon icon={faArrowRight} />
            </motion.button>
          </div>
        </motion.div>

        {/* FOLLOW US */}
        <motion.div variants={itemVariants} className='md:justify-self-end'>
          <h4 className='font-bold text-xl tracking-wider mb-6 relative inline-block'>
            FOLLOW US
            <span className="absolute left-0 -bottom-2 w-1/2 h-1 bg-amber-400"></span>
          </h4>
          <p className='text-gray-400'>Let us be social</p>
          <div className='mt-5 flex gap-6 text-2xl'>
            <motion.a whileHover={{ y: -5, color: '#E1306C' }} href="#" className="text-gray-300 transition-colors">
              <FontAwesomeIcon icon={faInstagram} />
            </motion.a>
            <motion.a whileHover={{ y: -5, color: '#1877F2' }} href="#" className="text-gray-300 transition-colors">
              <FontAwesomeIcon icon={faFacebook} />
            </motion.a>
            <motion.a whileHover={{ y: -5, color: '#ffffff' }} href="#" className="text-gray-300 transition-colors">
              <FontAwesomeIcon icon={faXTwitter} />
            </motion.a>
            <motion.a whileHover={{ y: -5, color: '#FBBF24' }} href="#" className="text-gray-300 transition-colors">
              <FontAwesomeIcon icon={faEnvelope} />
            </motion.a>
          </div>
        </motion.div>

      </motion.div>

      {/* COPYRIGHT BAR */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm"
      >
        <p>&copy; {new Date().getFullYear()} BOOK STORE. All rights reserved.</p>
      </motion.div>
    </footer>
  );
};

export default Footer;