import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit } from '@fortawesome/free-regular-svg-icons';
import { addBook, getBoughtBooks, getSoldBooks, getUserDetails } from '../services/AllApi';
import { toast } from 'react-toastify';
import EditProfile from '../components/EditProfile';
import { baseUrl } from '../services/BaseUrl';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Profile = () => {
    const [activeTab, setActiveTab] = useState("tab1"); 
    const [userData, setUserData] = useState({});
    const [purchasedBooks, setPurchasedBooks] = useState([]);
    const [soldBooks, setSoldBooks] = useState([]);
    
    // Extracted initial state so we can reset it easily
    const initialBookState = {
        title: "", author: "", noPages: "", imgUrl: "", price: "", 
        discountPrice: "", abstract: "", publisher: "", language: "", 
        isbn: "", category: "", uploadedImages: [],
    };
    const [bookData, setBookData] = useState(initialBookState);
    const [previewArray, setPreviewArray] = useState([]);
    const preview = "https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png";

    const onImgChange = (e) => {
        if(e.target.files[0]) {
            setPreviewArray([...previewArray, URL.createObjectURL(e.target.files[0])]);
            setBookData({...bookData, uploadedImages : [...bookData.uploadedImages, e.target.files[0]]});
        }
    }

    const resetForm = () => {
        setBookData(initialBookState);
        setPreviewArray([]);
    }

    const addBookClick = async () => {
        try {
            let reqBody = new FormData();
            for (let key in bookData){
                if (key !== 'uploadedImages') {
                    reqBody.append(key, bookData[key]);
                } else {
                    bookData.uploadedImages.forEach((eachImg) => {
                        reqBody.append("uploadedImages", eachImg);
                    });
                }
            }
            let apiResponse = await addBook(reqBody);
            if(apiResponse.status === 201){
                toast.success("Successfully added");
                resetForm(); // Clear form on success
            } else {
                toast.error(apiResponse.response.data.message);
            }
        } catch (error) {
            toast.error("something went wrong while adding book");
            console.log(error);
        }
    }

    const fetchUserData = async () => {
        try {
            let apiResponse = await getUserDetails();
            if(apiResponse.status === 200) {
                setUserData(apiResponse.data);
            } else {
                toast.error(apiResponse.response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong in the server");
        }
    }

    const onPurchaseHistoryClick = async () => {
        try {
            let apiResponse = await getBoughtBooks();
            if (apiResponse.status === 200) {
                setPurchasedBooks(apiResponse.data);
            } else {
                toast.error(apiResponse.response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong in the server");
        }
    }

    const onSoldBooksClick = async () => {
        try {
            let apiResponse = await getSoldBooks();
            if (apiResponse.status === 200) {
                setSoldBooks(apiResponse.data);
            } else {
                toast.error(apiResponse.response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong in the server");
        }
    }

    useEffect(() =>{
        fetchUserData();
    }, []);

    const tabs = [
        { id: "tab1", label: "Sell Book", action: () => {} },
        { id: "tab2", label: "My Listings", action: onSoldBooksClick },
        { id: "tab3", label: "Purchase History", action: onPurchaseHistoryClick }
    ];

    // Animation variants
    const tabContentVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
        exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
    };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
        <Header />
        
        <section className="max-w-7xl mx-auto">
            {/* HERO / COVER PHOTO */}
            <div className='relative w-full h-38 md:h-54 bg-linear-to-r from-gray-800 to-black rounded-b-3xl shadow-lg'>
                {/* Avatar overlaps the bottom edge */}
                <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className='absolute -bottom-20 left-10 md:left-20 bg-white p-2 rounded-full shadow-xl'
                >
                    <img 
                        className='w-42 h-42 rounded-full object-cover border-4 border-white' 
                        src={userData?.proPic ? `${baseUrl}/uploads/${userData.proPic}` : "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Circle-icons-profile.svg/960px-Circle-icons-profile.svg.png"} 
                        alt="Profile" 
                    />
                </motion.div>
            </div>

            {/* PROFILE INFO */}
            <div className='pt-20 px-10 md:px-20'>
                <div className='flex justify-between items-start'>
                    <div>
                        <h2 className='text-4xl font-extrabold text-gray-900'>{userData?.userName || 'Loading...'}</h2>
                        <p className="text-gray-500 font-medium mt-1">{userData?.email}</p>
                    </div>
                    <EditProfile />
                </div>
                <p className='text-gray-600 mt-6 max-w-4xl leading-relaxed'>
                    Welcome to your dashboard. Here you can manage your book listings, track your purchase history, and add new books to sell to the community.
                </p>
            </div>

            {/* TABS NAVIGATION */}
            <div className='mt-12 px-10 md:px-20 border-b border-gray-200'>
                <div className='flex gap-8'>
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => {
                                setActiveTab(tab.id);
                                tab.action();
                            }}
                            className={`relative pb-4 text-lg font-semibold transition-colors ${activeTab === tab.id ? 'text-blue-600' : 'text-gray-500 hover:text-gray-800'}`}
                        >
                            {tab.label}
                            {activeTab === tab.id && (
                                <motion.div 
                                    layoutId="profileTab" 
                                    className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full"
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* TABS CONTENT */}
            <div className='px-5 md:px-20 mt-10'>
                <AnimatePresence mode="wait">
                    
                    {/* TAB 1: SELL BOOK */}
                    {activeTab === "tab1" && (
                        <motion.div key="tab1" variants={tabContentVariants} initial="hidden" animate="visible" exit="exit" className='bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100'>
                            <h3 className='text-2xl font-bold text-gray-900 mb-8'>Post a New Book</h3>
                            
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                                {/* Left Column */}
                                <div className='flex flex-col gap-5'>
                                    <input value={bookData.title} onChange={(e) => setBookData({...bookData, title:e.target.value})} className='bg-gray-50 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition-all' type="text" placeholder='Book Title *' />
                                    <input value={bookData.author} onChange={(e) => setBookData({...bookData, author:e.target.value})} className='bg-gray-50 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition-all' type="text" placeholder='Author *' />
                                    <input value={bookData.noPages} onChange={(e) => setBookData({...bookData, noPages:e.target.value})} className='bg-gray-50 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition-all' type="text" placeholder='Number of Pages' />
                                    <input value={bookData.imgUrl} onChange={(e) => setBookData({...bookData, imgUrl:e.target.value})} className='bg-gray-50 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition-all' type="text" placeholder='Cover Image URL *' />
                                    <div className="flex gap-4">
                                        <input value={bookData.price} onChange={(e) => setBookData({...bookData, price:e.target.value})} className='bg-gray-50 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition-all w-full' type="number" placeholder='Original Price *' />
                                        <input value={bookData.discountPrice} onChange={(e) => setBookData({...bookData, discountPrice:e.target.value})} className='bg-gray-50 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition-all w-full' type="number" placeholder='Discount Price' />
                                    </div>
                                    <textarea value={bookData.abstract} onChange={(e) => setBookData({...bookData, abstract:e.target.value})} className='bg-gray-50 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition-all resize-none' placeholder='Book Abstract / Description' rows={5} />
                                </div>
                                
                                {/* Right Column */}
                                <div className='flex flex-col gap-5'>
                                    <input value={bookData.publisher} onChange={(e) => setBookData({...bookData, publisher:e.target.value})} className='bg-gray-50 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition-all' type="text" placeholder='Publisher' />
                                    <input value={bookData.language} onChange={(e) => setBookData({...bookData, language:e.target.value})} className='bg-gray-50 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition-all' type="text" placeholder='Language' />
                                    <input value={bookData.isbn} onChange={(e) => setBookData({...bookData, isbn:e.target.value})} className='bg-gray-50 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition-all' type="text" placeholder='ISBN' />
                                    <input value={bookData.category} onChange={(e) => setBookData({...bookData, category:e.target.value})} className='bg-gray-50 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition-all' type="text" placeholder='Category *' />
                                    
                                    {/* Image Upload Area */}
                                    <div className='mt-4 p-6 border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50 flex flex-col items-center justify-center'>
                                        {previewArray.length < 3 ? (
                                            <label className='cursor-pointer flex flex-col items-center group' htmlFor="filesUpload">
                                                <input onChange={(e) => onImgChange(e)} type="file" className='hidden' id="filesUpload" accept="image/*" />
                                                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-200 transition-colors">
                                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                                                </div>
                                                <span className="font-medium text-blue-600">Click to upload extra images</span>
                                                <span className="text-sm text-gray-500 mt-1">({previewArray.length}/3 images uploaded)</span>
                                            </label>
                                        ) : (
                                            <p className="text-green-600 font-bold">Maximum images reached (3/3)</p>
                                        )}

                                        {previewArray.length > 0 && (
                                            <div className='flex gap-4 mt-6 w-full overflow-x-auto pb-2'>
                                                {previewArray.map((eachPreview, index) => (
                                                    <img key={index} className='w-24 h-24 object-cover rounded-lg shadow-sm border border-gray-200 shrink-0' src={eachPreview} alt={`Preview ${index + 1}`} />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Form Actions */}
                            <div className='flex justify-end gap-4 mt-10 pt-6 border-t border-gray-100'>
                                <button onClick={resetForm} className='px-8 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-100 transition-colors'>Reset</button>
                                <button onClick={addBookClick} className='px-8 py-3 rounded-xl font-bold bg-black text-white hover:bg-gray-800 hover:-translate-y-1 transition-all shadow-md'>Post Book</button>
                            </div>
                        </motion.div>
                    )}

                    {/* TAB 2: MY LISTINGS (SOLD BOOKS) */}
                    {activeTab === "tab2" && (
                        <motion.div key="tab2" variants={tabContentVariants} initial="hidden" animate="visible" exit="exit">
                            {soldBooks?.length > 0 ? (
                                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
                                    {soldBooks?.map((eachBook, index) => (
                                        <motion.div 
                                            key={eachBook._id || index}
                                            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}
                                            className='bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all border border-gray-100 flex flex-col'
                                        >
                                            <div className='p-5 grow flex flex-col items-center text-center'>
                                                <img className='h-48 object-cover rounded-md shadow-sm mb-4' src={eachBook.imgUrl} alt={eachBook.title} />
                                                <h5 className='text-lg font-bold text-gray-900 line-clamp-1'>{eachBook.title}</h5>
                                                <h5 className='text-gray-500 text-sm mt-1'>{eachBook.author}</h5>
                                                <h5 className='mt-2 font-bold text-xl text-gray-900'>₹{eachBook.price}</h5>
                                            </div>
                                            <Link className='bg-blue-50 text-blue-700 font-bold py-3 text-center hover:bg-blue-100 transition-colors border-t border-blue-100' to={`/view/${eachBook._id}/book`}>View Details</Link>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : (
                                <div className='flex flex-col justify-center items-center py-20 bg-white rounded-3xl border border-gray-100'>
                                    <img className='w-48 opacity-80' src="https://i.pinimg.com/originals/ff/c8/81/ffc8814ceaa7a6fe7c40c0f4f82e816a.gif" alt="Empty" />
                                    <h3 className='text-gray-500 text-xl font-medium mt-6'>You haven't listed any books yet.</h3>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* TAB 3: PURCHASE HISTORY */}
                    {activeTab === "tab3" && (
                        <motion.div key="tab3" variants={tabContentVariants} initial="hidden" animate="visible" exit="exit">
                            {purchasedBooks?.length > 0 ? (
                                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
                                    {purchasedBooks?.map((eachBook, index) => (
                                        <motion.div 
                                            key={eachBook._id || index}
                                            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}
                                            className='bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all border border-gray-100 flex flex-col'
                                        >
                                            <div className='p-5 grow flex flex-col items-center text-center'>
                                                <img className='h-48 object-cover rounded-md shadow-sm mb-4' src={eachBook.imgUrl} alt={eachBook.title} />
                                                <h5 className='text-lg font-bold text-gray-900 line-clamp-1'>{eachBook.title}</h5>
                                                <h5 className='text-gray-500 text-sm mt-1'>{eachBook.author}</h5>
                                                <h5 className='mt-2 font-bold text-xl text-gray-900'>₹{eachBook.price}</h5>
                                            </div>
                                            <Link className='bg-black text-white font-bold py-3 text-center hover:bg-gray-800 transition-colors' to={`/view/${eachBook._id}/book`}>View Details</Link>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : (
                                <div className='flex flex-col justify-center items-center py-20 bg-white rounded-3xl border border-gray-100'>
                                    <img className='w-48 opacity-80' src="https://i.pinimg.com/originals/ff/c8/81/ffc8814ceaa7a6fe7c40c0f4f82e816a.gif" alt="Empty" />
                                    <h3 className='text-gray-500 text-xl font-medium mt-6'>You haven't purchased any books yet.</h3>
                                </div>
                            )}
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>
        </section>
    </div>
  );
};

export default Profile;