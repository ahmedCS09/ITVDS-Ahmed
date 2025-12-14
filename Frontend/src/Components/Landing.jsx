import React from 'react'
import bg from '../assets/bgImage.png'
import backend from '../assets/node.svg'
import db from '../assets/db.png'
import python from '../assets/python.png'
import react from '../assets/react.png'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import favIcon from '../assets/tvsLogo.png'

function Landing() {

  const imgRef = useRef(null);
  const imgRef2 = useRef(null);
  gsap.registerPlugin(ScrollTrigger)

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
  gsap.fromTo(imgRef.current.children,  {
        opacity: 0
      }, // start lower and invisible
      {
        opacity: 1,
        duration: 1.2,
        stagger: 0.25, // one by one with more delay
        ease: "power1.out",
         scrollTrigger: {
                    trigger: imgRef.current,   // the div we want to animate
                    start: "top 90%",          // when div enters viewport (80% from top)
                    toggleActions: "play none none reverse",
                    // play when enter, reverse when scroll back
                }
      });
      gsap.fromTo(imgRef2.current.children,  {
        opacity: 0
      }, // start lower and invisible
      {
        opacity: 1,
        duration: 1.2,
        stagger: 0.25, // one by one with more delay
        ease: "power1.out",
         scrollTrigger: {
                    trigger: imgRef2.current,   // the div we want to animate
                    start: "top 90%",          // when div enters viewport (80% from top)
                    toggleActions: "play none none reverse",
                    // play when enter, reverse when scroll back
                }
      });
 
}, []);

  return (
    <div className='parentMost h-auto w-screen bg-[#333333]'>
      <link rel="icon" href={favIcon}></link>
      <style>
        {`
      @import url('https://fonts.googleapis.com/css2?family=Varela+Round&display=swap');
      h1
{
        font-family: 'Varela Round', sans-serif;
      }
    `}
    </style>
      {/* Home Section */}
      <section id="home" className="min-h-screen w-full flex items-center justify-center bg-cover bg-center mb-8" style={{ backgroundImage: `url(${bg})`, backgroundSize: 'contain', backgroundColor: 'rgba(0,0,0,0.75)', backgroundBlendMode: 'multiply' }}>
        <div className="text-center text-white">
          <div className="heading-div flex items-center justify-center mb-4">
            <hr className='w-16' />
            <h1 className="text-3xl mx-4 font-bold inline font-mono">WELCOME TO</h1>
            <hr className='w-16' />
          </div>
          <h1 className="animated-heading text-6xl font-bold mb-4 font">TVS ONLINE</h1>
        </div>
      </section>

      {/* Features Section */}
{/* ... inside your App component, replace the old Features section with this ... */}

{/* Features Section (Full Viewport) */}
<section
    id="features"
    className="min-h-screen w-full flex items-center justify-center p-12 bg-[#333333] text-gray-800 mb-8"
>
    <div className="max-w-6xl w-full text-center">
        <h2 className="text-4xl font-extrabold text-white mb-10">✨ System Capabilities</h2>
        
        <div ref={imgRef} className="feature-div grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Feature 1: Real-time Detection */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
                <div className="text-4xl mb-4 text-red-500">🚨</div>
                <h3 className="text-2xl font-semibold mb-3">Real-time Violation Detection</h3>
                <p className="text-gray-600">Utilizes **high-speed computer vision** to detect infractions (speeding, red-light running, illegal parking) the moment they occur.</p>
            </div>

            {/* Feature 2: Evidence Capture */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
                <div className="text-4xl mb-4 text-yellow-500">📸</div>
                <h3 className="text-2xl font-semibold mb-3">Automated Evidence Capture</h3>
                <p className="text-gray-600">Automatically captures **high-resolution images and video clips** with integrated timestamps, license plate recognition (LPR), and location data.</p>
            </div>

            {/* Feature 3: Data Analytics & Reporting */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
                <div className="text-4xl mb-4 text-green-500">📈</div>
                <h3 className="text-2xl font-semibold mb-3">Intelligent Reporting & Analytics</h3>
                <p className="text-gray-600">Provides comprehensive dashboards to track violation hotspots, frequency, and **enforcement efficiency** across defined zones.</p>
            </div>
            
            {/* Feature 4: Cloud Integration (Row 2 Start) */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 md:col-span-1">
                <div className="text-4xl mb-4 text-indigo-500">☁️</div>
                <h3 className="text-2xl font-semibold mb-3">Secure Cloud Integration</h3>
                <p className="text-gray-600">All violation data and evidence are securely uploaded to a cloud platform, ensuring **data integrity** and easy access for authorities.</p>
            </div>
            
            {/* Feature 5: Multi-Sensor Support (Row 2 End) */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 md:col-span-2">
                <div className="text-4xl mb-4 text-cyan-500">🛰️</div>
                <h3 className="text-2xl font-semibold mb-3">Multi-Sensor & Drone Compatibility</h3>
                <p className="text-gray-600">Designed to integrate seamlessly with various hardware, including fixed roadside cameras, mobile units, and **aerial drone surveillance platforms**.</p>
            </div>

        </div>
    </div>
</section>

      {/* Team Section */}
      <section id="team" className="min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-[#333333]">
        <div className="text-center bg-opacity-50 p-8 rounded-lg">
          <h2 className="text-4xl font-bold mb-8 text-white">Our Team</h2>
          <div ref={imgRef2} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="member-div w-72 p-6 bg-gray-700 bg-opacity-80 rounded-lg flex flex-col items-center bg-white max-w-xs mx-auto">
              <img src={python} className='w-16 h-16' alt="" />
              <h3 className="text-2xl font-semibold mb-4">Member 1</h3>
              <p>Ahmed Haroon</p>
              <p>23-CS-64</p>
            </div>
            <div className="member-div w-72 p-6 bg-gray-700 bg-opacity-80 rounded-lg flex flex-col items-center bg-white max-w-xs mx-auto">
              <img src={python} className='w-16 h-16' alt="" />
              <h3 className="text-2xl font-semibold mb-4">Member 2</h3>
              <p>S.Muhammad Shariq</p>
              <p>23-CS-83</p>
            </div>
            <div className="member-div w-72 p-6 bg-gray-700 bg-opacity-80 rounded-lg flex flex-col items-center bg-white max-w-xs mx-auto">
              <img src={db} className='w-16 h-16' alt="" />
              <h3 className="text-2xl font-semibold mb-4">Member 3</h3>
              <p>Muhammad Haris</p>
              <p>23-CS-80</p>
            </div>
            <div className="member-div w-72 p-6 bg-gray-700 bg-opacity-80 rounded-lg flex flex-col items-center bg-white max-w-xs mx-auto">
              <img src={backend} className='w-16 h-16' alt="" />
              <h3 className="text-2xl font-semibold mb-4">Member 4</h3>
              <p>Muhammad Waqi</p>
              <p>23-CS-59</p>
            </div>
            <div className="member-div w-72 p-6 bg-gray-700 bg-opacity-80 rounded-lg flex flex-col items-center bg-white max-w-xs mx-auto">
              <img src={react} className='w-16 h-16' alt="" />
              <h3 className="text-2xl font-semibold mb-4">Member 5</h3>
              <p>Ahmed Musab</p>
              <p>23-CS-87</p>
            </div>
            <div className="member-div w-72 p-6 bg-gray-700 bg-opacity-80 rounded-lg flex flex-col items-center max-w-xs mx-auto bg-white">
              <img src={react} className='w-16 h-16' alt="" />
              <h3 className="text-2xl font-semibold mb-4">Member 6</h3>
              <p>Ahmed Zaman Khan</p>
              <p>23-CS-55</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing
