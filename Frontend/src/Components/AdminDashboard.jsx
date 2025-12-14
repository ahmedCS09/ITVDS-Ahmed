import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar.jsx';
import BarChart1 from './Barchart1.jsx';
import PieChart1 from './Piechart1.jsx';
import favIcon from '../assets/tvsLogo.png'
import CompressedSB from './CompressedSB.jsx';
import MobilSB from './MobilSB.jsx';

function AdminDashboard() {

  const [isSBOpen, setIsSBOpen] = useState(false);
  //IF MOBILE SCREEN

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const cardContent = [
    { title: 'Total Today', value: 12 },
    { title: 'This Week', value: 24 },
    { title: 'This Month', value: 36 },
    { title: 'Challans Issued', value: 50 },
    { title: 'Pending Challans', value: 10 },
    { title: 'Top Violation', value: 'Unfastened Seatbelt' }
  ]

  return (
    <div className='flex min-h-screen bg-[#333333]'>
      <link rel="icon" href={favIcon}></link>

      {isSBOpen ? (
        <CompressedSB className='hidden sm:block' open={isSBOpen} setOpen={setIsSBOpen} />
      ) : (
        <Sidebar className='hidden sm:block' open={isSBOpen} setOpen={setIsSBOpen} />
      )}

      <div className="flex flex-col w-full h-full py-9 p-6 sm:p-12">
        
        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full mt-9">
          {cardContent.map((item) => (
            <div key={item.title} className="bg-[rgba(0,0,0,0.75)] rounded-lg border min-h-32 flex flex-col justify-center items-center p-6">
              <h1 className='text-lg text-[#B1B1B1]'>{item.title}</h1>
              <p className='text-white font-semibold text-xl'>{item.value}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 w-full mt-10'>
          <div className="flex justify-center">
            <PieChart1 />
          </div>
          <div className="flex justify-center">
            <BarChart1 />
          </div>
        </div>

      </div>
    </div>
  )
}

export default AdminDashboard
