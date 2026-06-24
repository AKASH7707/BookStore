import React, { useEffect, useState } from 'react'
import AdminSidebar from './AdminSidebar'
import AdminHeader from './AdminHeader'
import { adminGetAllUsers, getAllBooks } from '../services/AllApi';
import { toast } from 'react-toastify';



const AdminDashboard = () => {

    const [allUsers, setAllUsers] = useState([]);
  
    const getUserData = async () => {
      try {
        let apiResponse = await adminGetAllUsers();
        if ( apiResponse.status == 200 ) {
          setAllUsers(apiResponse.data.allUsers);
        } else {
          toast(apiResponse.response.data.message)
        }
      } catch (error) {
        console.log("Something went wrong in server");
        toast.error("Unable to fetch users")
      }
    }

  const [allBooks, setAllBooks] = useState([]);

  const getBookData = async () => {
      try {
          let apiResponse = await getAllBooks('');
          if(apiResponse.status == 200) {
              setAllBooks(apiResponse.data.allBooks)
          } else {
              toast.error(apiResponse.response.data.message);
          }
      } catch (error) {
          console.log("Something went wrong in server");
          toast.error("Unable to fetch books")
      }
  }

  useEffect(() => {
    getBookData();
    getUserData();
  }, [])

  return (
    <section className='grid grid-cols-[1fr_5fr]'>
        <AdminSidebar />
        <div>
            <AdminHeader />
            <div className='grid grid-cols-2 mt-30 gap-5 mx-10'>
              <div className='flex-col justify-center items-center'>
                <img className='h-100 w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSwuAlHDRUiWRhiuNOvliSKVlfef3RzjscjGJh532XWL5fnLNYub7QZczA&s=10" alt="books image" />
                <h3 className='ms-30 text-3xl font-bold'>Books Count : <span className='text-green-400'>{allUsers?.length}</span></h3>
              </div>
              <div className='flex-col justify-center items-center'>
                <img className='h-90 w-90' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0QcdiySFXnm9bGagBzLVz6o4cZ0sacOR48d5g7pWBow&s=10" alt="Users image" />
                <h3 className='ms-20 mt-10 text-3xl font-bold' >Users Count : <span className='text-green-400'>{allBooks?.length}</span></h3>
              </div>
            </div>
        </div>
    </section>
  )
}

export default AdminDashboard