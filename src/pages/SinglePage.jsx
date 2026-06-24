import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { buyBook, getSingleBook } from '../services/AllApi';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { baseUrl } from '../services/BaseUrl';
import Header from '../components/Header';
import { loadStripe } from '@stripe/stripe-js';
import { motion } from 'framer-motion';

const SinglePage = () => {
    const { id } = useParams();
    const [data, setData] = useState({});
    const [openModal, setOpenModal] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const getData = async () => {
        setIsLoading(true);
        try {
            let apiResponse = await getSingleBook(id);
            if (apiResponse.status === 200) {
                setData(apiResponse.data);
            } else {
                console.log(apiResponse.response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong when fetching data");
        } finally {
            setIsLoading(false);
        }
    };

    const buyBookClick = async () => {
        try {
            // Note: In a production app, it's best to put this key in a .env file!
            const stripe = await loadStripe('pk_test_51TiX6zLV41R6AywW0SNFy6kSQnMgcRCPV1zfo4hhdC4rnqExaxB3EC6StxGYEABnZ4xsuvItQNFocCOg2CZuhH2E00yzkjIKbL');
            let apiResponse = await buyBook(id);
            if (apiResponse.status === 200) {
                let session = apiResponse.data;
                window.location.href = session.url;
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong while Buying the Book");
        }
    };

    useEffect(() => {
        getData();
    }, [id]);

    // Framer motion variants for the staggered entrance
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
        <Header />
        
        <section className='max-w-6xl mx-auto px-5 pt-10'>
            {isLoading ? (
                <div className="flex justify-center items-center h-[60vh]">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
                </div>
            ) : (
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className='bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden mt-10'
                >
                    <div className='grid grid-cols-1 md:grid-cols-12 gap-10 p-8 md:p-12'>
                        
                        {/* LEFT COLUMN: Image */}
                        <motion.div variants={itemVariants} className='md:col-span-4 flex flex-col items-center justify-start'>
                            <div className='relative w-full max-w-sm'>
                                <img 
                                    className={`w-full object-cover rounded-xl shadow-2xl ${data?.buyerMail ? 'opacity-60 grayscale' : ''}`} 
                                    src={data?.imgUrl} 
                                    alt={data?.title} 
                                />
                                {data?.buyerMail && (
                                    <div className='absolute top-4 right-4 bg-red-600 text-white font-bold px-4 py-1.5 rounded-full shadow-lg'>
                                        SOLD OUT
                                    </div>
                                )}
                            </div>
                            
                            <button 
                                onClick={() => setOpenModal(true)} 
                                className='mt-8 flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition-colors bg-blue-50 px-5 py-2.5 rounded-full hover:bg-blue-100'
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                View Gallery
                            </button>
                        </motion.div>

                        {/* RIGHT COLUMN: Details */}
                        <motion.div variants={itemVariants} className='md:col-span-8 flex flex-col'>
                            <div className="mb-6 border-b border-gray-100 pb-6">
                                <h1 className='text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight'>{data?.title}</h1>
                                <p className='text-2xl text-blue-600 mt-2 font-medium'>By {data?.author}</p>
                            </div>

                            {/* Price Section */}
                            <div className='flex items-end gap-4 mb-8'>
                                <span className='text-5xl font-black text-gray-900'>₹{data?.discountPrice || data?.price}</span>
                                {data?.discountPrice && data?.discountPrice !== data?.price && (
                                    <span className='text-2xl text-gray-400 line-through mb-1'>₹{data?.price}</span>
                                )}
                            </div>

                            {/* Metadata Grid */}
                            <div className='grid grid-cols-2 sm:grid-cols-3 gap-6 mb-8 bg-gray-50 p-6 rounded-2xl border border-gray-100'>
                                <div>
                                    <p className='text-sm text-gray-500 uppercase tracking-wider font-bold mb-1'>Publisher</p>
                                    <p className='text-gray-900 font-medium'>{data?.publisher}</p>
                                </div>
                                <div>
                                    <p className='text-sm text-gray-500 uppercase tracking-wider font-bold mb-1'>Pages</p>
                                    <p className='text-gray-900 font-medium'>{data?.noPages}</p>
                                </div>
                                <div>
                                    <p className='text-sm text-gray-500 uppercase tracking-wider font-bold mb-1'>ISBN</p>
                                    <p className='text-gray-900 font-medium'>{data?.isbn}</p>
                                </div>
                            </div>

                            {/* Abstract / Description */}
                            <div className='mb-10 grow'>
                                <h3 className='text-xl font-bold text-gray-900 mb-3'>About this book</h3>
                                <p className='text-gray-600 leading-relaxed text-justify'>{data?.abstract}</p>
                            </div>
                            
                            {/* Actions */}
                            <div className='flex flex-col sm:flex-row gap-4 mt-auto pt-6 border-t border-gray-100'>
                                <Link 
                                    to={'/books'} 
                                    className='flex-1 py-4 border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-colors text-center'
                                >
                                    &larr; Back to Books
                                </Link>
                                
                                {data?.buyerMail ? (
                                    <button 
                                        disabled 
                                        className='flex-1 py-4 bg-gray-200 text-gray-500 font-bold rounded-xl cursor-not-allowed flex items-center justify-center gap-2'
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg>
                                        Currently Sold Out
                                    </button>
                                ) : (
                                    <button 
                                        onClick={buyBookClick} 
                                        className='flex-1 py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-800 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-gray-300 flex items-center justify-center gap-2'
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                                        Buy Now Securely
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </section>

        {/* IMAGE GALLERY MODAL */}
        <Modal size="4xl" dismissible show={openModal} onClose={() => setOpenModal(false)}>
            <ModalHeader>Image Gallery</ModalHeader>
            <ModalBody>
                <div className="flex justify-center">
                    {data?.uploadedImages?.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {data.uploadedImages.map((eachImg, index) => (
                                <img 
                                    key={index}
                                    className='w-full h-64 object-cover rounded-lg shadow-sm border border-gray-200' 
                                    src={`${baseUrl}/uploads/${eachImg}`} 
                                    alt={`Gallery Image ${index + 1}`} 
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center py-10">
                            <img className="rounded-lg shadow-sm mb-4" src='https://media.tenor.com/vLK4Mq3jiKIAAAAM/cat-no.gif' alt="No uploaded images" />
                            <p className="text-gray-500 font-medium">No additional images available for this book.</p>
                        </div>
                    )}
                </div>
            </ModalBody>
            <ModalFooter>
                <Button color="dark" onClick={() => setOpenModal(false)}>Close Gallery</Button>
            </ModalFooter>
        </Modal>
    </div>
  );
};

export default SinglePage;