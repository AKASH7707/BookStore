import React, { useContext, useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Books from './pages/Books'
import Contact from './pages/Contact'
import Auth from './pages/Auth'
import Pnf from './pages/Pnf'
import './App.jsx'
import Footer from './components/Footer.jsx'
import { Slide, ToastContainer } from 'react-toastify'
import Profile from './pages/Profile.jsx'
import SinglePage from './pages/SinglePage.jsx'
import PaymentSuccess from './components/PaymentSuccess.jsx'
import PaymentFailure from './components/PaymentFailure.jsx'
import Loading from './components/Loading.jsx'
import AdminDashboard from './admin/AdminDashboard.jsx'
import AdminBooks from './admin/AdminBooks.jsx'
import AdminUsers from './admin/AdminUsers.jsx'
import { routeContext } from './Context/AuthContext.jsx'

const App = () => {

  const [ loading, setLoading] = useState(true);

  const {role} = useContext(routeContext);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, [])

  return (
    <>
      <Routes>
        <Route path='/' element={loading ? <Loading /> : <Home />} />  
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth isFromRegister={true} />} />
        <Route path='/books' element={<Books />} />


        {
          role == "user" && <>
          <Route path='/profile' element={<Profile />} />
          <Route path='/view/:id/book' element={<SinglePage />} />
          <Route path='/paymentSuccess' element={<PaymentSuccess />} />
          <Route path='/paymentFailure' element={<PaymentFailure />} />
          </>
        }

        {
          role == "admin" && <>
          <Route path='/admin' element={<AdminDashboard />} />
          <Route path='/admin/books' element={<AdminBooks />} />
          <Route path='/admin/users' element={<AdminUsers />} />
          </>
        }
        

        <Route path='/*' element={<Pnf />} />
      </Routes>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}
        />
    </>
  )
}

export default App