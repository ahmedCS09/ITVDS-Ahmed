import React from 'react'
import Navbar from '../Components/Navbar'
import AdminDashboard from '../Components/AdminDashboard'
import Footer from '../Components/Footer'
import favIcon from '../assets/tvsLogo.png'

function AdminDashboardPage() {
  return (
    <>
    <link rel="icon" href={favIcon}></link>
    <div className='parentMost'>
      <Navbar />
      <AdminDashboard />
      <Footer />
    </div>
    </>
  )
}

export default AdminDashboardPage
