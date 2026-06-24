import React, { useEffect, useState } from 'react'
import AdminSidebar from './AdminSidebar'
import AdminHeader from './AdminHeader'
import { toast } from 'react-toastify'
import { deleteBook, getAllBooks } from '../services/AllApi'
import { useParams } from 'react-router-dom'

const AdminBooks = () => {

    const [allBooks, setAllBooks] = useState([]);

    const getData = async () => {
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

    const onDeleteClick = async (id) => {
        try {
            let apiResponse = await  deleteBook(id);
            if(apiResponse.status == 200) {
                getData();
            } else {
                toast.error(apiResponse.response.data.message);
            }
        } catch (error) {
            console.log("Something went wrong in server");
            toast.error("Unable to delete books")
        }
    }

    useEffect(() => {
        getData()
    },[])

  return (
    <section className='grid grid-cols-[1fr_5fr]'>
        <AdminSidebar />
        <div>
            <AdminHeader />
            <div>
                {
                    allBooks?.length > 0 && <div className='grid grid-cols-4 m-5 gap-4'>
                        {
                            allBooks?.map((eachBook) => (
                                <div className='border rounded-2xl p-3'>
                                    <img src={eachBook.imgUrl} alt="BookImage" />
                                    <h2>Title : {eachBook.title}</h2>
                                    <h2>Author : {eachBook.author}</h2>
                                    <button onClick={() => {
                                        onDeleteClick(eachBook._id)
                                    }} className='bg-amber-300 p-3 rounded-2xl'>Delete</button>
                                </div>
                            ))
                        }
                    </div>
                }
            </div>
        </div>
    </section>
  )
}

export default AdminBooks