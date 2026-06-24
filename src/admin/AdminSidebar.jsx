import React from 'react'
import { Link } from 'react-router-dom'

const AdminSidebar = () => {
  return (
    <div className='min-h-screen bg-gray-600 text-white text-center border border-black'>
        <Link to={'/admin'}><h1 className='text-2xl font-bold my-5'>Admin Dashboard</h1></Link>
        <hr className='text-black' />
        <div className='text-2xl flex flex-col gap-10 mt-15 text-gray-200'>
            <Link to={'/admin/books'} className='hover:text-white'>Books</Link>
            <Link to={'/admin/users'} className='hover:text-white'>Users</Link>
        </div>
    </div>
  )
}

export default AdminSidebar