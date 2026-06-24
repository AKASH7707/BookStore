import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { getAllReviews, getLimitedBooks } from '../services/AllApi';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion'; // Imported Framer Motion

const Home = () => {
    const [limitedBooks, setLimitedBooks] = useState([]);
    const [reviews, setReviews] = useState([]);

    const getLimitedBook = async () => {
        try {
            let apiResponse = await getLimitedBooks();
            if(apiResponse.status === 200){
                setLimitedBooks(apiResponse.data.limitedBooks);
            } else {
                toast.error(apiResponse.response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        }
    };

    const getReviews = async () => {
        try {
            let apiResponse = await getAllReviews();
            if(apiResponse.status === 200){
                setReviews(apiResponse.data.allReviews);
            } else {
                toast.error(apiResponse.response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        }
    };

    useEffect(() => {
        getLimitedBook();
        getReviews();
    }, []);

  return (
    <>
        <Header />
        
        {/* HERO SECTION */}
        <section  id='section1'>
            <div className='w-full h-full items-center flex justify-center' style={{backgroundColor:'rgba(0, 0, 0, 0.5)'}}>
                <motion.div 
                    initial={{ opacity: 0, y: 50 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className='text-white text-center'
                >
                    <h2 className='text-6xl font-bold mb-4'>Wonderful Gifts</h2>
                    <h3 className='text-xl mb-6'>Gift your family and friends a book</h3>
                    <input 
                        className='bg-white text-black w-96 p-4 rounded-full focus:outline-none focus:ring-4 focus:ring-blue-400 transition-shadow duration-300 shadow-lg' 
                        type="text" 
                        placeholder='Search Books Here...' 
                    />
                </motion.div>
            </div>
        </section>

        {/* NEW ARRIVALS SECTION */}
        <section className='px-10 md:px-40 py-20 bg-gray-50'>
            <motion.div 
                initial={{ opacity: 0 }} 
                whileInView={{ opacity: 1 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.6 }}
            >
                <h2 className='text-center text-4xl font-bold tracking-tight text-gray-900'>NEW ARRIVALS</h2>
                <h3 className='text-center text-xl text-gray-600 mt-2'>Explore Our Latest Collection</h3>
            </motion.div>
        
            {
                limitedBooks?.length > 0 ? (
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-12'>
                    {
                        limitedBooks?.map((eachBook, index) => (
                            <motion.div 
                                key={eachBook._id || index} // Added missing key prop
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className='text-center p-5 bg-white rounded-xl shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 flex flex-col items-center cursor-pointer border border-gray-100'
                            >
                                <img className='h-64 object-cover rounded-md mb-4' src={eachBook.imgUrl} alt={eachBook.title} />
                                <h5 className='text-blue-700 font-semibold text-lg line-clamp-1'>{eachBook.title}</h5>
                                <h5 className='text-gray-600 mt-1'>{eachBook.author}</h5>
                                <h5 className='mt-2 font-bold text-gray-900'>${eachBook.price}</h5>
                            </motion.div>
                        ))
                    }
                    </div>
                ) : (
                    <div className="flex justify-center mt-10">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
                    </div>
                )
            }
            
            <motion.div 
                className='text-center py-14'
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <button className='bg-black px-8 py-3 rounded-full text-white font-medium hover:bg-gray-800 transition-colors shadow-lg'>
                    Explore More
                </button>
            </motion.div>
        </section>

        {/* FEATURED AUTHORS SECTION */}
        <section className='px-10 md:px-40 py-20 bg-white overflow-hidden'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className='text-4xl font-bold text-gray-900 mb-2'>FEATURED AUTHORS</h2>
                    <h3 className='text-2xl text-blue-600 mb-6'>Captivates With Every Word</h3>
                    <p className='text-justify text-gray-700 leading-relaxed'>
                        Passionate writer, avid reader, and lifelong explorer of ideas. My journey as an author began with a simple thought — stories have the power to connect hearts, spark curiosity, and leave lasting impressions. Over the years, I’ve dedicated myself to creating books that inspire, entertain, and encourage readers of all ages to dream beyond boundaries. 
                        <br /> <br />
                        My writing style blends emotion, creativity, and meaningful themes, often inspired by everyday moments, human experiences, and the beauty of possibility. Whether I’m crafting heartfelt characters, exploring mysterious plots, or sharing real-world insights, my goal remains the same: to give readers a story worth remembering.
                    </p>
                </motion.div>
                <motion.div 
                    className='flex justify-center'
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <img 
                        className='w-full max-w-md rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500' 
                        src="https://images.squarespace-cdn.com/content/v1/64bfd6aa127fba0754a78d65/1690617601186-7MS4W32UWBXKFKZTCQ14/authorphotos5-1024x683.jpg" 
                        alt="Featured Author" 
                    />
                </motion.div>
            </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section className='px-10 md:px-40 py-20 bg-gray-50 flex flex-col justify-center items-center'>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className='text-center mb-12'
            >
                <h2 className='text-4xl font-bold text-gray-900'>TESTIMONIALS</h2>
                <h3 className='text-xl text-gray-600 mt-2'>See What Others Are Saying</h3>
            </motion.div>

            {
                reviews?.length > 0 ? (
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl'>
                    {
                        reviews.map((eachReview, index) => (
                            <motion.div 
                                key={eachReview._id || index} // Added missing key prop
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15, duration: 0.5 }}
                                className='flex items-start bg-white shadow-md hover:shadow-lg transition-shadow duration-300 p-6 gap-6 rounded-2xl border border-gray-100'
                            >
                                <div className='shrink-0'>
                                    <img 
                                        className='w-16 h-16 rounded-full border-2 border-blue-100' 
                                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Circle-icons-profile.svg/960px-Circle-icons-profile.svg.png" 
                                        alt="Profile" 
                                    />
                                </div>
                                <div>
                                    <p className='font-bold text-xl text-gray-900'>{eachReview.userName}</p>
                                    <p className='text-gray-600 mt-2 italic'>“{eachReview.userReview}”</p>
                                </div>
                            </motion.div>
                        ))
                    }
                    </div>
                ) : (
                    <div className="flex justify-center mt-10">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
                    </div>
                )
            }
        </section>
    </>
  );
};

export default Home;