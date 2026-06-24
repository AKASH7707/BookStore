import React from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Pnf = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        
        <section className="grow flex justify-center items-center px-5 py-12">
            <motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-white p-10 md:p-16 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center text-center max-w-xl w-full"
            >
                {/* LARGE 404 STATUS CODES */}
                <motion.h1 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 150, damping: 15, delay: 0.1 }}
                    className="text-9xl font-black tracking-widest text-gray-200 relative select-none"
                >
                    404
                    <span className="absolute inset-0 flex items-center justify-center text-4xl font-extrabold text-black tracking-normal">
                        Oops!
                    </span>
                </motion.h1>
                
                {/* ERROR MESSAGE */}
                <motion.h2 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl font-bold text-gray-900 mt-6 mb-4"
                >
                    Page Not Found
                </motion.h2>
                
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-500 text-lg mb-10 leading-relaxed"
                >
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let's get you back on track.
                </motion.p>
                
                {/* NAVIGATION BACK HOME */}
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="w-full"
                >
                    <Link 
                        to="/" 
                        className="inline-block w-full sm:w-auto bg-black text-white font-bold text-lg px-8 py-4 rounded-xl hover:bg-gray-800 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-gray-200"
                    >
                        &larr; Back to Home
                    </Link>
                </motion.div>
            </motion.div>
        </section>
    </div>
  );
};

export default Pnf;