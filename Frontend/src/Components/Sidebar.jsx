import React from 'react'
import { faList } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHandPaper } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from 'react-router-dom';

function Sidebar(props) {

  const { open, setOpen, className } = props;

  return (
    <div className={`parentMost h-auto ${className}`}>
      <div className="sidebar h-full relative flex flex-col bg-[#0A0A0A] text-white text-sm w-48 h- gap-4 h-fullitems-center py-18 px-4 shadow-xl">
        <button className='absolute right-1 top-20 font-bold' onClick={() => setOpen(!open)}>X</button>
        <NavLink to='/admin-dashboard' className={({ isActive }) => `active ${isActive ? 'bg-[#6B6B6B]' : 'hover:bg-white/10'} flex items-center gap-2 p-2 rounded-lg hover:scale-100 !important md:scale-`}>
          <FontAwesomeIcon icon={faList} />
          Dashboard
        </NavLink>

        <NavLink to='/violations' className={({ isActive }) => `active ${isActive ? 'bg-[#6B6B6B]' : 'hover:bg-white/10'} flex items-center gap-2 p-2 rounded-lg hover:scale-100 !important`}>
          <FontAwesomeIcon icon={faHandPaper} />
          Violations
        </NavLink>
      </div>
    </div>
  )
}

export default Sidebar
