import React from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const PaymentSuccess = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        
        <section className='grow flex justify-center items-center px-5 py-12'>
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                className='bg-white p-10 md:p-16 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center text-center max-w-xl w-full'
            >
                {/* SUCCESS GIF */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                    <img 
                        className='w-64 md:w-80 object-contain mb-8' 
                        src="https://assets-v2.lottiefiles.com/a/0fec3d74-5606-11ef-8b0e-4ff82aa28e0f/SbuCh7VADR.gif" 
                        alt="Payment Successful" 
                    />
                </motion.div>
                
                {/* SUCCESS TEXT */}
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className='text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight'
                >
                    Payment Successful!
                </motion.h1>
                
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className='text-lg text-gray-500 mb-10 leading-relaxed'
                >
                    Thank you for your purchase. Your payment has been processed successfully, and the book has been securely added to your collection.
                </motion.p>
                
                {/* ACTION BUTTONS */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className='flex flex-col sm:flex-row gap-4 w-full'
                >
                    <Link 
                        to="/profile" 
                        className='flex-1 py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-800 hover:-translate-y-1 transition-all duration-300 shadow-lg flex justify-center items-center gap-2'
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                        View My Books
                    </Link>
                    <Link 
                        to="/books" 
                        className='flex-1 py-4 bg-gray-50 text-gray-800 font-bold rounded-xl border border-gray-200 hover:bg-gray-100 hover:-translate-y-1 transition-all duration-300 flex justify-center items-center gap-2'
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                        Continue Shopping
                    </Link>
                </motion.div>
            </motion.div>
        </section>
    </div>
  );
};

export default PaymentSuccess;