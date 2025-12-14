import React from 'react'
import { useEffect, useState } from 'react'

function Clock() {

    const [month, setMonth] = useState(0);
    const [day, setDay] = useState(0);
    const [year, setYear] = useState(0);
    const [hours, setHours] = useState(0);
    const [mins, setMins] = useState(0);
    const [session, setSession] = useState('AM');

    useEffect(() => {
        const date = new Date();
        const m = date.toLocaleString('default', { month: 'short' })
        setMonth(m);
    }, []);
    useEffect(() => {
        const date = new Date();
        setDay(date.getDate());
    }, []);
    useEffect(() => {
        const date = new Date();
        setYear(date.getFullYear());
    }, []);
    useEffect(() => {
        const date = new Date();
        if (date.getHours() === 0) {
            setHours(12);
        }
        if (date.getHours() >= 12) {
            setSession('PM');
        }
        if (date.getHours() > 12) {
            setHours(date.getHours() - 12);
        } else {
            setHours(date.getHours());
        }
    }, []);
    useEffect(() => {
        const date = new Date();
        setMins(date.getMinutes());
    }, []);

    return (
        <div>
            <div className='flex flex-col'>
                <div className='text-xs md:text-[12px]'>
                    {
                        `${day} `
                    }

                    {
                        `${month} `
                    }

                    {
                        year
                    }
                </div>
                <div className='md:text-[8px] text-[6px]'>
                    {
                        `${hours} : `
                    }
                    {
                        `${mins} `
                    }
                    {
                        session
                    }
                </div>
            </div>
        </div>
    )
}

export default Clock
