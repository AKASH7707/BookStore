import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { getAllBooks } from '../services/AllApi';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';

const Books = () => {
  const [allBooks, setAllBooks] = useState([]);
  const [token, setToken] = useState('');
  const [searchKey, setSearchKey] = useState('');
  const [categories, setCategories] = useState([]);
  const [dummyData, setDummyData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getData = async () => {
      setIsLoading(true);
      try {
          let apiResponse = await getAllBooks(searchKey);
          if(apiResponse.status === 200){
              setAllBooks(apiResponse.data.allBooks);
              setDummyData(apiResponse.data.allBooks);
              
              // Extract unique categories cleanly
              let allCategories = [...new Set(apiResponse.data.allBooks.map(book => book.category))];
              setCategories(allCategories);
          } else {
              toast.error(apiResponse.response.data.message);
          }
      } catch (error) {
          console.log(error);
          toast.error("Something went wrong");
      } finally {
          setIsLoading(false);
      }
  };

  const displayCat = (cat) => {
    if (cat === 'All') {
        setAllBooks(dummyData);
    } else {
        setAllBooks(dummyData.filter((eachBook) => eachBook.category === cat));
    }
  };

  useEffect(() => {
    setToken(localStorage.getItem('token'));
    getData();
  }, [searchKey]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      
      {token ? (
        <section className='max-w-7xl mx-auto px-5 py-10'>
          
          {/* HEADER & SEARCH */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className='flex flex-col items-center mb-16'
          >
            <h1 className='text-5xl font-extrabold text-gray-900 mb-8 tracking-tight'>Our Collection</h1>
            <div className='flex w-full max-w-2xl shadow-lg rounded-full overflow-hidden'>
              <input 
                onChange={(e) => setSearchKey(e.target.value)} 
                className='w-full px-6 py-4 outline-none text-lg text-gray-700' 
                type="text" 
                placeholder="Search for titles, authors..."
              />
              <button className='px-8 py-4 bg-black text-white font-semibold hover:bg-gray-800 transition-colors'>
                Search
              </button>
            </div>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-5 gap-10'>
            
            {/* SIDEBAR FILTERS */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className='col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit sticky top-24'
            >
              <h2 className='text-xl font-bold border-b pb-3 mb-4 text-gray-800'>Categories</h2>
              <div className='flex flex-col gap-3'>
                <label className='flex items-center gap-3 cursor-pointer group'>
                  <input 
                    name='cat' 
                    defaultChecked
                    onChange={() => displayCat('All')} 
                    type="radio" 
                    className='w-4 h-4 accent-blue-600 cursor-pointer' 
                  />
                  <span className='text-gray-700 group-hover:text-blue-600 transition-colors font-medium'>All Books</span>
                </label>
                
                {categories?.map((eachCat, index) => (
                   <label key={index} className='flex items-center gap-3 cursor-pointer group'>
                      <input 
                        name='cat' 
                        onChange={() => displayCat(eachCat)} 
                        type="radio" 
                        className='w-4 h-4 accent-blue-600 cursor-pointer' 
                      />
                      <span className='text-gray-600 group-hover:text-blue-600 transition-colors capitalize'>
                        {eachCat}
                      </span>
                    </label>
                ))}
              </div>
            </motion.div>
            
            {/* BOOK GRID */}
            <div className='col-span-1 md:col-span-4'>
                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : allBooks?.length > 0 ? (
                    <motion.div layout className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
                        <AnimatePresence>
                            {allBooks.map((eachBook, index) => (
                                <motion.div 
                                    layout 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    key={eachBook._id} 
                                    className='bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 flex flex-col relative'
                                >
                                    {/* Sold Out Badge remains untouched */}
                                    {eachBook.buyerMail && (
                                        <div className='absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10'>
                                            SOLD OUT
                                        </div>
                                    )}

                                    <div className='p-6 grow flex flex-col items-center text-center'>
                                        <img 
                                            className={`h-56 object-cover rounded-md shadow-sm mb-5 ${eachBook.buyerMail ? 'opacity-50 grayscale' : ''}`} 
                                            src={eachBook.imgUrl} 
                                            alt={eachBook.title} 
                                        />
                                        <h5 className='text-xl font-bold text-gray-900 line-clamp-1'>{eachBook.title}</h5>
                                        <h5 className='text-blue-600 font-medium mt-1'>{eachBook.author}</h5>
                                        <h5 className='mt-3 font-extrabold text-2xl text-gray-800'>₹{eachBook.price}</h5>
                                    </div>
                                    
                                    {/* CHANGED SECTION: Always show the View Details button */}
                                    <div className='p-4 border-t bg-gray-50 flex justify-center'>
                                        <Link 
                                            to={`/view/${eachBook._id}/book`}
                                            className='w-full py-2 bg-black text-white font-bold rounded-lg hover:bg-gray-800 transition-colors block text-center'
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
                        className='flex flex-col items-center justify-center h-64 text-gray-500'
                    >
                        <svg className="w-16 h-16 mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <h3 className='text-2xl font-semibold text-gray-700'>No books found</h3>
                        <p className='mt-2'>Try adjusting your search or filters.</p>
                    </motion.div>
                )}
            </div>
          </div>
        </section>
      ) : (
        <section className='min-h-[80vh] flex justify-center items-center bg-gray-50 px-5'>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className='bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full border border-gray-100'
          >
            <div className='w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6'>
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7z"></path></svg>
            </div>
            <h2 className='text-3xl font-bold text-gray-900 mb-3'>Authentication Required</h2>
            <p className='text-gray-500 mb-8'>You need to be logged in to explore our full collection of books.</p>
            <Link 
                to="/login"
                className='block w-full py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-800 hover:-translate-y-1 transition-all duration-300 shadow-md'
            >
                Go to Login
            </Link>
          </motion.div>
        </section>
      )}
    </div>
  );
};

export default Books;