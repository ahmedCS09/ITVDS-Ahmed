import React from 'react'
import { faList } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHandPaper } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from 'react-router-dom';
import useModal from '../Context/modalContext';

function MobilSB() {

  const openViolations = useModal((state) => state.openViolations)
  const closeViolations = useModal((state) => state.closeViolations)

  return (
    <div className='parentMost h-auto'>
      <div className="mobile_sb relative flex flex-col bg-[#0A0A0A] text-white text-sm w-16 h-full gap-4 items-center py-18">
        <NavLink onClick={() => closeViolations()} to='/admin-dashboard' className={({ isActive }) => `active ${isActive ? 'bg-[#6B6B6B]' : 'hover:bg-white/10'} flex items-center gap-2 p-2 rounded-lg hover:scale-100 !important px-4 md:scale-`}>
          <FontAwesomeIcon icon={faList} />
        </NavLink>

        <NavLink onClick={() => openViolations()} to='/violations' className={({ isActive }) => `active ${isActive ? 'bg-[#6B6B6B]' : 'hover:bg-white/10'} flex items-center gap-2 p-2 rounded-lg hover:scale-100 !important px-4`}>
          <FontAwesomeIcon icon={faHandPaper} />
        </NavLink>
      </div>
    </div>
  )
}

export default MobilSB
