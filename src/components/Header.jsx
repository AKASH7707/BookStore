import { faFacebook, faInstagram, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom'; 
import { Dropdown, DropdownItem } from "flowbite-react";
import { motion } from 'framer-motion';

const Header = () => {
    const [token, setToken] = useState("");
    const location = useLocation(); // Tracks the current route for the active underline
    const navigate = useNavigate();

    useEffect(() => {
        setToken(localStorage.getItem("token") || "");
    }, []);

    // Framer Motion variant for the header dropping in
    const headerVariants = {
        hidden: { opacity: 0, y: -50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    // Array to map through links cleanly
    const navLinks = [
        { name: 'HOME', path: '/' },
        { name: 'BOOKS', path: '/books' },
        { name: 'CONTACT', path: '/contact' },
    ];

    const onLogoutClick = () => {
        localStorage.clear();
        navigate('/login');
    }

  return (
    <motion.header
        initial="hidden"
        animate="visible"
        variants={headerVariants}
        className="sticky top-0 z-50 bg-white shadow-md"
    >
        {/* TOP SECTION */}
        <div className='grid grid-cols-1 md:grid-cols-3 py-3 px-5 md:px-10 items-center gap-4 md:gap-0'>
            
            {/* Logo */}
            <motion.div whileHover={{ scale: 1.05 }} className="flex justify-center md:justify-start cursor-pointer">
                <img className='w-16 drop-shadow-sm' src="https://vectorified.com/images/book-icon-png-18.png" alt="Book Store Logo" />
            </motion.div>

            {/* Title */}
            <h1 className='text-3xl font-extrabold text-center tracking-wider text-gray-900'>
                BOOK STORE
            </h1>

            {/* Icons & Auth */}
            <nav className='flex justify-center md:justify-end'>
                <ul className='flex gap-6 items-center text-xl text-gray-700'>
                    <motion.li whileHover={{ scale: 1.2, color: "#E1306C" }} className='cursor-pointer transition-colors'>
                        <FontAwesomeIcon icon={faInstagram} />
                    </motion.li>
                    <motion.li whileHover={{ scale: 1.2, color: "#1877F2" }} className='cursor-pointer transition-colors'>
                        <FontAwesomeIcon icon={faFacebook} />
                    </motion.li>
                    <motion.li whileHover={{ scale: 1.2, color: "#000000" }} className='cursor-pointer transition-colors'>
                        <FontAwesomeIcon icon={faXTwitter} />
                    </motion.li>
                    
                    {
                        token ? (
                            <Dropdown id='dropDown' inline label={<FontAwesomeIcon icon={faUser} className="text-2xl hover:text-blue-600 transition-colors" />} dismissOnClick={false}>
                                <DropdownItem><Link to={'/profile'}>Profile</Link></DropdownItem>
                                <DropdownItem><button onClick={onLogoutClick} className="text-red-600 font-semibold w-full text-left">Log out</button></DropdownItem>
                            </Dropdown>
                        ) : (
                            <Link to={'/login'}>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className='flex items-center gap-2 border-2 rounded-full text-base font-semibold px-5 py-1.5 border-black hover:text-white hover:bg-black transition-all duration-300'
                                >
                                    <FontAwesomeIcon icon={faUser} /> Login
                                </motion.button>
                            </Link>
                        )
                    }
                </ul>
            </nav>
        </div>

        {/* BOTTOM NAV SECTION */}
        <div className='bg-black text-white p-3 flex justify-center shadow-inner'>
            <nav>
                <ul className='flex gap-10'>
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                to={link.path}
                                className={`relative font-medium tracking-wide py-1 hover:text-gray-300 transition-colors ${
                                    location.pathname === link.path ? 'text-blue-400' : 'text-white'
                                }`}
                            >
                                {link.name}
                                
                                {/* Gliding Underline Animation */}
                                {location.pathname === link.path && (
                                    <motion.div
                                        layoutId="nav-underline"
                                        className="absolute left-0 -bottom-1 w-full h-0.75 bg-blue-400 rounded-full"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    </motion.header>
  )
}

export default Header;