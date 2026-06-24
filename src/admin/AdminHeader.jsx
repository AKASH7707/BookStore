import React from 'react'
import { useNavigate } from 'react-router-dom';

const AdminHeader = () => {

  const navigate = useNavigate();

  const onLogoutClick = () => {
    localStorage.clear();
    navigate('/login');
  }

  return (
    <header className='grid grid-cols-[4fr_1fr] bg-gray-700 py-3 items-center px-10 border border-black'>
        <h1 className='text-3xl font-bold text-center text-white'>Admin Page</h1>
        <button onClick={onLogoutClick} className='p-2 text-2xl rounded bg-gray-100 hover:cursor-pointer hover:bg-gray-200'>Logout</button>

    </header>
  )
}

export default AdminHeader