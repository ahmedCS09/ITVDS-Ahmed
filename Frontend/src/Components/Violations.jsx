import React, { useState, useEffect } from 'react'
import Sidebar from './Sidebar.jsx';
import favIcon from '../assets/tvsLogo.png'
import v1 from '../assets/v1.jpg'
import v2 from '../assets/v2.jpg'
import v3 from '../assets/v3.jpg'
import CompressedSB from './CompressedSB.jsx';
import { useQuery, keepPreviousData } from "@tanstack/react-query"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import Modal from './Modal.jsx';

function Violations() {
    const [ isSBOpen, setIsSBOpen ] = useState(false);
    const [ search, setSearch ] = useState('')
    const [ date, setDate ] = useState('')
    const [ type, setType ] = useState('')
    const [ status, setStatus ] = useState('')
    const [ isSelectedItem, setIsSelectedItem ] = useState(null)

    const cardContent = [
        { photoURL: v1, title: 'Waqi Shakil', type: 'Unfastened Seatbelt', amount: 5000, date: '01-11-2025', vNumber: 'AFZ-929', status: 'Pending Action' },
        { photoURL: v2, title: 'Ahmed Musab', type: 'Signal Jump', amount: 3000, date: '30-11-2025', vNumber: 'ABC-292', status: 'Addressed' },
        { photoURL: v3, title: 'Muhammad Shariq', type: 'No helmet', amount: 4000, date: '28-11-2025', vNumber: 'KLL-4195', status: 'Pending Action' },
    ]

    const fetchViolations = () => {
        let filtered = [...cardContent]

        if (search) {
            const q = search.toLowerCase()
            filtered = filtered.filter((item) =>
                item.vNumber.toLowerCase().includes(q)
            )
        }
        if (date) {
            filtered = filtered.filter(item => {
                const converted = item.date.split('-').reverse().join('-'); // 01-11-2025 → 2025-11-01
                return converted === date;
            });
        }
        // Filter by Type
        if (type && type !== "All") {
            filtered = filtered.filter(item => item.type.toLowerCase().includes(type.toLowerCase()));
        }

        // Filter by Status
        if (status && status !== "all") {
            filtered = filtered.filter(item => {
                if (status === "issued") return item.status.toLowerCase().includes("addressed");
                if (status === "not-issued") return item.status.toLowerCase().includes("pending");
                return true;
            });
        }
        return filtered
    }
    const { isLoading, isError, data } = useQuery({
        queryKey: ['violations', search, date, type, status],
        queryFn: fetchViolations,
        placeholderData: keepPreviousData,
        staleTime: 60 * 1000,
        retry: 3,
        retryDelay: 2000
    })
    const handleClear = () => {
        setSearch('');
        setDate('')
        setStatus('')
        setType('')
    }

    if (isLoading) {
        return (
            <div className='parentMost flex w-screen h-screen bg-[#333333] items-center justify-center'>
                <h1 className='text-white text-2xl'>LOADING...</h1>
            </div>
        )
    }

    if (isError) {
        return (
            <div className='parentMost flex w-screen h-screen bg-[#333333] items-center justify-center'>
                <p className='text-red-500 text-xl'>Error loading violations. Please try again.</p>
            </div>
        )
    }

    return (
        <div className='parentMost flex w-screen min-h-screen bg-[#333333]'>
            <link rel="icon" href={favIcon} />
            {isSBOpen ?
                <CompressedSB className='hidden sm:block' open={isSBOpen} setOpen={setIsSBOpen} /> :
                <Sidebar className='hidden sm:block' open={isSBOpen} setOpen={setIsSBOpen} />
            }
            <div className="hero w-full flex flex-col flex-wrap justify-center gap-4 md:py-24 items-center p-4">
                <div className='flex flex-col sm:flex-row flex-wrap w-full justify-center gap-4 md:gap-6 lg:gap-10'>
                    <div className='flex items-center gap-2'>
                        <p className='text-white font-semibold text-sm md:text-base'>Date</p>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className='p-1.5 md:p-2 text-[#B1B1B1] border rounded bg-transparent text-sm md:text-base w-full sm:w-auto'
                        />
                    </div>
                    <div className='flex items-center gap-2'>
                        <p className='text-white font-semibold text-sm md:text-base'>Type</p>
                        <select onChange={(e) => setType(e.target.value)}
                            className='p-1.5 md:p-2 text-[#B1B1B1] border rounded bg-transparent text-sm md:text-base w-full sm:w-auto'
                        >
                            <option value="All">ALL</option>
                            <option value="Helmet">Helmet</option>
                            <option value="Seatbelt">Seatbelt</option>
                            <option value="Signal">Signal</option>
                        </select>
                    </div>
                    <div className='flex items-center gap-2'>
                        <p className='text-white font-semibold text-sm md:text-base'>Vehicle Number</p>
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            type="text"
                            className='text-sm md:text-base text-[#B1B1B1] border rounded p-1.5 md:p-2 bg-transparent w-full sm:w-32 md:w-auto'
                            placeholder="Search..."
                        />
                    </div>
                    <div className='flex gap-2'>
                        <button
                            className='bg-white rounded px-4 py-1.5 md:py-2 font-semibold text-sm md:text-base hover:bg-gray-100 transition-colors w-full sm:w-auto'
                        >
                            Search
                        </button>
                        <button
                            onClick={handleClear}
                            className='rounded border px-4 py-1.5 md:py-2 border-[#B1B1B1] text-[#B1B1B1] font-semibold text-sm md:text-base hover:border-white hover:text-white transition-colors w-full sm:w-auto'
                        >
                            Clear
                        </button>
                    </div>
                </div>

                <div className='text-sm flex flex-wrap justify-between w-full max-w-md h-auto bg-[rgba(0,0,0,0.75)] rounded-2xl px-5 py-2 mt-4'>
                    <label htmlFor="all" className='flex items-center gap-2 text-white cursor-pointer'>
                        <input
                            name='challan'
                            id='all'
                            type="radio"
                            value='all'
                            className='cursor-pointer'
                            onChange={(e) => setStatus(e.target.value)}
                        />
                        <p>All</p>
                    </label>
                    <label htmlFor="issued" className='flex items-center gap-2 text-white cursor-pointer'>
                        <input
                            name='challan'
                            id='issued'
                            type="radio"
                            value='issued'
                            className='cursor-pointer'
                            onChange={(e) => setStatus(e.target.value)}
                        />
                        <p>Issued</p>
                    </label>
                    <label htmlFor="not-issued" className='flex items-center gap-2 text-white cursor-pointer'>
                        <input
                            name='challan'
                            id='not-issued'
                            type="radio"
                            value='not-issued'
                            className='cursor-pointer'
                            onChange={(e) => setStatus(e.target.value)}
                        />
                        <p>Not-Issued</p>
                    </label>
                </div>

                <div className="boxParent flex flex-col w-full h-auto gap-4 items-center p-4">
                    {data.length === 0 ? (
                        <div className="text-white text-lg mt-8">
                            No violations found matching your criteria.
                        </div>
                    ) : (
                        data.map((item) => (
                            <div
                                key={item.vNumber}
                                className="relative box w-full max-w-6xl rounded-lg bg-[rgba(0,0,0,0.75)] overflow-hidden shadow-lg"
                            >
                                <div className="flex flex-col lg:flex-row">
                                    <div className='lg:w-1/5 w-full'>
                                        <img
                                            className='h-48 md:h-56 w-full object-cover'
                                            src={item.photoURL}
                                            alt={`Violation by ${item.title}`}
                                        />
                                    </div>
                                    <div className='lg:w-3/5 w-full grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4 p-4 md:p-6 items-center'>
                                        <div>
                                            <p className='text-[#B1B1B1] text-sm'>Name</p>
                                            <h1 className='text-white font-semibold'>{item.title}</h1>
                                        </div>
                                        <div>
                                            <p className='text-[#B1B1B1] text-sm'>Type</p>
                                            <h1 className='text-white font-semibold'>{item.type}</h1>
                                        </div>
                                        <div>
                                            <p className='text-[#B1B1B1] text-sm'>Amount</p>
                                            <h1 className='text-white font-semibold'>{item.amount}</h1>
                                        </div>
                                        <div>
                                            <p className='text-[#B1B1B1] text-sm'>Date</p>
                                            <h1 className='text-white font-semibold'>{item.date}</h1>
                                        </div>
                                        <div>
                                            <p className='text-[#B1B1B1] text-sm'>Vehicle Number</p>
                                            <h1 className='text-white font-semibold'>{item.vNumber}</h1>
                                        </div>
                                        <div>
                                            <p className='text-[#B1B1B1] text-sm'>Status</p>
                                            <h1 className='text-white font-semibold'>{item.status}</h1>
                                        </div>
                                    </div>
                                    <div className='lg:w-1/5 w-full flex flex-col justify-center items-center gap-4 p-4 md:p-6'>
                                        <button className='rounded-md bg-[#FF0000] text-white px-6 py-2 w-full lg:w-auto'>Issue</button>
                                        <button className='rounded-md bg-[#B1B1B1] text-white px-6 py-2 w-full lg:w-auto'>Print</button>
                                    </div>
                                </div>
                                <button onClick={() => setIsSelectedItem(item)} className='text-white absolute right-1 top-1'>View Details<FontAwesomeIcon className='px-2' icon={faArrowUpRightFromSquare} /></button>
                            </div>
                        ))
                    )}
                </div>
                {
                    isSelectedItem &&
                    <Modal open={isSelectedItem} close={() => setIsSelectedItem(null)} />
                }
            </div>
        </div>
    )
}

export default Violations