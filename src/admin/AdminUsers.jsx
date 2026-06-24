import React, { useEffect, useState } from 'react'
import AdminSidebar from './AdminSidebar'
import AdminHeader from './AdminHeader'
import { adminGetAllUsers, userDelete } from '../services/AllApi';
import { toast } from 'react-toastify';
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";


const AdminUsers = () => {

  const [allUsers, setAllUsers] = useState([]);

  const getData = async () => {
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
  


  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await userDelete(id);
      if ( apiResponse.status == 200 ) {
        getData();
      } else {
        toast(apiResponse.response.data.message)
      }
    } catch (error) {
      console.log("Something went wrong in server");
      toast.error("Unable to delete user")
    }
  }

  useEffect(() => {
    getData();
  }, [])

  return (
    <section className='grid grid-cols-[1fr_5fr]'>
        <AdminSidebar />
        <div>
            <AdminHeader />
            <div className='overflow-x-auto m-5'>
              <Table hoverable>
                <TableHead>
                  <TableRow>
                    <TableHeadCell>Id</TableHeadCell>
                    <TableHeadCell>Name</TableHeadCell>
                    <TableHeadCell>Email</TableHeadCell>
                    {/* <TableHeadCell>Operation</TableHeadCell> */}
                    <TableHeadCell>
                      <span className="sr-only">Delete</span>
                    </TableHeadCell>
                  </TableRow>
                </TableHead>
                <TableBody className="divide-y">
                  {
                    allUsers?.map((eachUser) => (
                    <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                      <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                        {eachUser?._id}
                      </TableCell>
                      <TableCell>{eachUser?.userName}</TableCell>
                      <TableCell>{eachUser?.email}</TableCell>
                      <TableCell>
                        <button onClick={()=>onDeleteClick(eachUser?._id)} href="#" className="font-medium hover:cursor-pointer text-primary-600 hover:underline dark:text-primary-500">
                          Delete
                        </button>
                      </TableCell>
                    </TableRow>
                    ))
                  }
                </TableBody>
              </Table>
            </div>
        </div>
    </section>
  )
}

export default AdminUsers