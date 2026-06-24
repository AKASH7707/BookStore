import React, { useContext, useState } from 'react';
import Header from '../components/Header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import { Link, useNavigate } from 'react-router-dom';
import { googleLoginUser, loginUser, registerUser } from '../services/AllApi';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { motion, AnimatePresence } from 'framer-motion';
import { routeContext } from '../Context/AuthContext';

const Auth = ({ isFromRegister }) => {

  const {setData} = useContext(routeContext)

  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    userName: '',
    email: '',
    password: ''
  });

  const onRegisterClick = async () => {
    try {
      let apiResponse = await registerUser(userData);
      if (apiResponse.status === 201) {
        toast.success(apiResponse.data.message);
        navigate('/login');
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error('Something went wrong while registering the user');
    }
  };

  const onLoginClick = async () => {
    try {
      let payload = {
        email: userData.email,
        password: userData.password
      };

      let apiResponse = await loginUser(payload);
      if (apiResponse.status === 200) {
        let token = apiResponse.data.token;
        // localStorage.setItem('token', token);
        let obj = {
          token,
          role : apiResponse.data.userType
        }
        setData(obj);

        toast.success(apiResponse.data.message);
        let {userType} = apiResponse.data;
        
        if ( userType == 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
        
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong in server");
    }
  };

  const onGoogleLoginClick = async (token) => {
    const decoded = jwtDecode(token);
    let reqBody = {
      userName: decoded.name,
      email: decoded.email,
      proPic: decoded.picture
    };
    
    try {
      let apiResponse = await googleLoginUser(reqBody);
      if (apiResponse.status === 200) {
        let token = apiResponse.data.token;
        localStorage.setItem('token', token);
        toast.success(apiResponse.data.message);
        navigate('/');
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Google authentication failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      {/* Background Section */}
      <section 
        id='auth' 
        className='grow relative flex justify-center items-center py-12 px-5'
      >
        {/* Dark Overlay for the background image */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        {/* AUTH CARD */}
        <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className='relative z-10 w-full max-w-md bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 p-8 md:p-10 rounded-3xl shadow-2xl text-white flex flex-col items-center gap-6'
        >
            <motion.div 
                layoutId="userIcon"
                className='w-20 h-20 bg-gray-800 border-2 border-gray-600 rounded-full flex justify-center items-center shadow-inner'
            >
              <FontAwesomeIcon className='text-3xl text-gray-300' icon={faUser} />
            </motion.div>
            
            <motion.h1 layout className='text-3xl font-bold tracking-wider'>
                {isFromRegister ? 'Create Account' : 'Welcome Back'}
            </motion.h1>

            <div className='w-full flex flex-col gap-4 mt-2'>
                <AnimatePresence mode="popLayout">
                    {isFromRegister && (
                        <motion.div
                            initial={{ opacity: 0, height: 0, y: -10 }}
                            animate={{ opacity: 1, height: "auto", y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            <input 
                                onChange={(e) => setUserData({...userData, userName:e.target.value })} 
                                className='w-full px-5 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all' 
                                type="text" 
                                placeholder='Full Name' 
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
                
                <motion.input 
                    layout
                    onChange={(e) => setUserData({...userData, email:e.target.value })} 
                    className='w-full px-5 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all' 
                    type="email" 
                    placeholder='Email Address' 
                />
                
                <motion.input 
                    layout
                    onChange={(e) => setUserData({...userData, password:e.target.value })} 
                    className='w-full px-5 py-3 bg-gray-800/50 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition-all' 
                    type="password" /* FIXED: Was type="text" */
                    placeholder='Password' 
                />
            </div>

            <motion.p layout className='text-xs text-gray-400 text-center w-full'>
              *We will never share your details with anyone else.
            </motion.p>

            <motion.button 
                layout
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={isFromRegister ? onRegisterClick : onLoginClick} 
                className='w-full bg-white text-black font-bold text-lg py-3 rounded-xl hover:bg-gray-200 transition-colors shadow-lg mt-2'
            >
                {isFromRegister ? 'Register' : 'Login'}
            </motion.button>

            <motion.div layout className='w-full flex items-center justify-center gap-4 my-2 opacity-60'>
                <div className='h-px bg-gray-500 grow'></div>
                <span className='text-sm font-medium'>OR</span>
                <div className='h-px bg-gray-500 grow'></div>
            </motion.div>

            <motion.div layout className='w-full flex justify-center'>
                <GoogleLogin
                  theme="filled_black" /* Matches the dark theme slightly better */
                  shape="pill"
                  onSuccess={credentialResponse => {
                    onGoogleLoginClick(credentialResponse.credential);
                  }}
                  onError={() => {
                    console.log('Login Failed');
                    toast.error("Google authentication failed");
                  }}
                />
            </motion.div>

            <motion.p layout className='text-sm text-gray-300 mt-4'>
                {isFromRegister ? 'Already have an account?' : 'New here?'} 
                <Link 
                    className='ml-2 text-blue-400 hover:text-blue-300 font-semibold hover:underline transition-all' 
                    to={isFromRegister ? '/login' : '/register'}
                >
                    {isFromRegister ? 'Sign in' : 'Create an account'}
                </Link> 
            </motion.p>
        </motion.div>
      </section>
    </div>
  );
};

export default Auth;