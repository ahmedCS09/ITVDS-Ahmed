import React from 'react'
import Landing from '../Components/Landing.jsx'
import Navbar from '../Components/Navbar.jsx'
import Footer from '../Components/Footer.jsx'
import favIcon from '../assets/tvsLogo.png'

function LandingPage() {
    return (
        <>
        <link rel="icon" href={favIcon}></link>
        <div className='parentMost'>
            <Navbar />
            <Landing />
            <Footer />
        </div>
        </>
    )
}

export default LandingPage
