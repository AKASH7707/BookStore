import React from 'react';
import Header from '../components/Header'; // Added the missing import
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const PaymentFailure = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        
        <section className='grow flex justify-center items-center px-5 py-12'>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className='bg-white p-10 md:p-16 rounded-3xl shadow-xl border border-red-100 flex flex-col items-center text-center max-w-xl w-full'
            >
                {/* FAILURE GIF */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                >
                    <img 
                        className='w-48 md:w-64 object-contain mb-8 mix-blend-multiply' 
                        src="https://i.pinimg.com/originals/9d/16/7e/9d167e72839894c971c90f60ab00d916.gif" 
                        alt="Payment Failed" 
                    />
                </motion.div>
                
                {/* ERROR TEXT */}
                <motion.h1 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className='text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight'
                >
                    Payment Failed
                </motion.h1>
                
                <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className='text-lg text-gray-500 mb-10 leading-relaxed'
                >
                    We couldn't process your transaction. Don't worry, no charges were made to your account. Please check your payment details and try again.
                </motion.p>
                
                {/* ACTION BUTTONS */}
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className='flex flex-col sm:flex-row gap-4 w-full'
                >
                    <Link 
                        to="/books" 
                        className='flex-1 py-4 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 hover:-translate-y-1 transition-all duration-300 shadow-lg flex justify-center items-center gap-2'
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"></path></svg>
                        Try Again
                    </Link>
                    <Link 
                        to="/contact" 
                        className='flex-1 py-4 bg-gray-50 text-gray-800 font-bold rounded-xl border border-gray-200 hover:bg-gray-100 hover:-translate-y-1 transition-all duration-300 flex justify-center items-center gap-2'
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                        Contact Support
                    </Link>
                </motion.div>
            </motion.div>
        </section>
    </div>
  );
};

export default PaymentFailure;