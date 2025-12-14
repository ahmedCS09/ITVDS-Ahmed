import React from 'react'
import favIcon from '../assets/authIcon.png'
import bgImage from '../assets/bgImage.png'
import tvsLogo from '../assets/tvsLogo.png'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import gsap from 'gsap'

function LoginPage() {

useEffect(() => {
        gsap.fromTo(".animated-heading", {
            opacity: 0
        },
            {
                opacity: 1,
                duration: 0.75,
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut"
            });
    }, []);

    return (
        <>
            <link rel="icon" href={favIcon}></link>
            <div className='parentMost w-screen min-h-screen flex flex-col items-center justify-center gap-20 sm:gap-24 p-4 sm:p-8' style={{
                backgroundImage: `url(${bgImage})`, backgroundSize: 'contain', backgroundColor: 'rgba(0,0,0,0.75)', backgroundBlendMode: 'multiply'
            }}>
                <style>{`
                        @import url('https://fonts.googleapis.com/css2?family=Varela+Round&display=swap');
h1 {
  font-family: 'Varela Round', sans-serif;
}`
                }
                </style>
                <div className="w-40 h-16">
                    <img
                        className='h-full'
                        src={tvsLogo}
                        alt="TVS"
                    />
                </div>
                <div className="w-full main justify-items-center items-center grid grid-cols-1 sm:grid-cols-2">
                    <div className='w-[60%] heading-parent flex flex-col items-center text-white'>
                        <div className="heading-div flex items-center gap-1 justify-center mb-4">
                            <hr className='w-16' />
                            <h2 className="text-2xl sm:text-3xl mx-4 font-semibold inline text-center tracking-wider">WELCOME TO</h2>
                            <hr className='w-16' />
                        </div>
                        <h1 className="animated-heading text-4xl sm:text-6xl font-bold mb-4 font text-center">TVS ONLINE</h1>
                    </div>
                    <div className="box sm:w-[75%] w-9/10 h-auto py-10 flex flex-col items-center justify-center gap-3">
                        <h2 className='text-2xl sm:text-4xl mx-4 font-semibold inline text-center text-white p-6 tracking-wider'>Create Account</h2>
                        <form action="" className='w-full h-1/2 flex flex-col items-center justify-center gap-6'>
                            <div className='inputBox grid grid-cols-2 gap-4 w-full'>
                                <input type="text" className='placeholder:text-[#BFBCBC] px-2 text-xs py-1 border border-2 rounded h-auto border-[#BFBCBC]' placeholder='Full Name As Per CNIC' />
                                <input type="text" className='border border-2 rounded h-auto text-xs py-1 border-[#BFBCBC] placeholder:text-[#BFBCBC] px-2' placeholder='Email Address' />
                                <input type="text" className='placeholder:text-[#BFBCBC] text-xs py-1  px-2 border border-2 rounded h-auto border-[#BFBCBC]' placeholder='CNIC Number' />
                                <input type="text" className='placeholder:text-[#BFBCBC] text-xs py-1  px-2 border border-2 rounded h-auto border-[#BFBCBC]' placeholder='Mobile Number' />
                                <input type="text" className='placeholder:text-[#BFBCBC] text-xs py-1  px-2 border border-2 rounded h-auto border-[#BFBCBC]' placeholder='Gender' />
                                <input type="text" className='placeholder:text-[#BFBCBC] text-xs py-1  px-2 border border-2 rounded h-auto border-[#BFBCBC]' placeholder='Date of Birth' />
                                <input type="text" className='placeholder:text-[#BFBCBC] text-xs py-1  px-2 border border-2 rounded h-auto border-[#BFBCBC]' placeholder='Password' />
                                <input type="text" className='placeholder:text-[#BFBCBC] text-xs py-1  px-2 border border-2 rounded h-auto border-[#BFBCBC]' placeholder='Confirm Password' />
                            </div>
                            <button type='submit' className='placeholder:text-[#BFBCBC] px-2 border-white border bg-white rounded-3xl px-16 font-semibold'>Register</button>
                        </form>
                        <div className="heading-div flex items-center justify-center mb-4 text-white">
                            <hr className='w-24' />
                            <p className="mx-4 inline font-bold font-mono text-center text-[#BFBCBC]">OR</p>
                            <hr className='w-24' />
                        </div>
                        <p className='text-white text-center font-semibold'>Already have an account?</p>
                        <Link to='/login' className='text-red-500/100 text-center font-bold'>Sign in</Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default LoginPage
