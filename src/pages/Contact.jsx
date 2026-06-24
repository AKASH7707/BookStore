import { faEnvelope, faPaperPlane } from '@fortawesome/free-regular-svg-icons';
import { faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import Header from '../components/Header';
import { toast } from 'react-toastify';
import { addReview } from '../services/AllApi';
import { motion } from 'framer-motion';

const Contact = () => {

    const [review, setReview] = useState({
      userName : "",
      email : "",
      userReview : ""
    });

    const onReviewClick = async () => {
      // Basic validation
      if(!review.userName || !review.email || !review.userReview) {
          toast.warning("Please fill out all fields");
          return;
      }

      try {
        let newReview = review;
        let apiResponse = await addReview(newReview);
        if ( apiResponse.status === 201 ) {
          toast.success("Review added successfully!");
          // Clear the form after successful submission
          setReview({ userName: "", email: "", userReview: "" });
        } else {
          toast.error(apiResponse.response.data.message);
        }
      } catch (error) {
        console.log(error);
        toast.error("Something went wrong when submitting your review");
      }
    };

    // Framer Motion Variants
    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    const cardVariant = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      
      <section className='max-w-7xl mx-auto px-5 py-16'>
        
        {/* HEADER TEXT */}
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='flex flex-col gap-5 items-center mb-16'
        >
          <h1 className='text-4xl md:text-5xl font-extrabold text-gray-900'>Get in Touch</h1>
          <p className='text-center text-gray-600 max-w-3xl leading-relaxed text-lg'>
            We’d love to hear from you! Whether you have a question about a book, need help with an order, want to know more about our services, or simply wish to share feedback — we’re here to help. Our team is passionate about books and committed to making your reading experience enjoyable and effortless.
          </p>
        </motion.div>

        {/* CONTACT INFO CARDS */}
        <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-20'
        >
            <motion.div variants={cardVariant} className='bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow'>
              <div className='bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex justify-center items-center text-2xl mb-4'>
                <FontAwesomeIcon icon={faLocationDot} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600">123 Main Street, Apt 4B<br/>Anytown, CA 91234</p>
            </motion.div>

            <motion.div variants={cardVariant} className='bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow'>
              <div className='bg-green-100 text-green-600 w-16 h-16 rounded-full flex justify-center items-center text-2xl mb-4'>
                <FontAwesomeIcon icon={faPhone} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600">+91 9876543210<br/>Mon-Fri, 9am to 6pm</p>
            </motion.div>

            <motion.div variants={cardVariant} className='bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow'>
              <div className='bg-purple-100 text-purple-600 w-16 h-16 rounded-full flex justify-center items-center text-2xl mb-4'>
                <FontAwesomeIcon icon={faEnvelope} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600">contact@bookstore.com<br/>We reply within 24 hours</p>
            </motion.div>
        </motion.div>

        {/* FORM & MAP SECTION */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch'>
          
          {/* LEFT: FORM */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100'
          >
            <h2 className='font-bold text-3xl text-gray-900 mb-2'>Write a Review</h2>
            <p className="text-gray-500 mb-8">Share your thoughts on our books and services.</p>
            
            <div className="space-y-5">
                <div>
                    <input 
                        value={review.userName}
                        onChange={(e) => setReview({...review, userName : e.target.value})} 
                        className='w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition-all' 
                        type="text" 
                        placeholder='Your Name' 
                    />
                </div>
                <div>
                    <input 
                        value={review.email}
                        onChange={(e) => setReview({...review, email : e.target.value})} 
                        className='w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition-all' 
                        type="email" 
                        placeholder='Your Email Address' 
                    />
                </div>
                <div>
                    <textarea 
                        value={review.userReview}
                        onChange={(e) => setReview({...review, userReview : e.target.value})} 
                        rows="5"
                        className='w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition-all resize-none' 
                        placeholder='What did you think?' 
                    />
                </div>
                <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onReviewClick} 
                    className='w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors flex justify-center items-center gap-3 shadow-md'
                >
                    Send Review <FontAwesomeIcon icon={faPaperPlane} />
                </motion.button>
            </div>
          </motion.div>

          {/* RIGHT: MAP */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='h-100 lg:h-auto rounded-3xl overflow-hidden shadow-lg border border-gray-100'
          >
            <iframe 
                className='w-full h-full' 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3217.8716299126286!2d76.3426426!3d10.018903600000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080ffce877d5ef%3A0x8bef6870ad11b98!2sLuminar%20Technolab%20-%20Python%2C%20Data%20Science%2C%20AI%2C%20ASP.NET%2C%20Flutter%2C%20Software%20Testing%20Training%20Institute%20in%20Kochi!5e1!3m2!1sen!2sin!4v1779872281240!5m2!1sen!2sin" 
                loading="lazy"
                title="Store Location"
                style={{ border: 0 }}
                allowFullScreen=""
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Contact;