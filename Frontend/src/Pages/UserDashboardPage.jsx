import React from 'react'
import Navbar from '../Components/Navbar'
import UserDashboard from '../Components/UserDashboard'
import Footer from '../Components/Footer'
import favIcon from '../assets/tvsLogo.png'

function UserDashboardPage() {
  return (
  <>
    <link rel="icon" href={favIcon}></link>
    <div className='parentMost'>
      <Navbar />
      <UserDashboard />
      <Footer />
    </div>
    </>
  )
}

export default UserDashboardPage
