import tvsLogo from '../assets/tvsLogo.png'
import { Link } from 'react-router-dom';
import { faList } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHandPaper } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from 'react-router-dom';
import { faBell } from '@fortawesome/free-regular-svg-icons'
import { faUser } from '@fortawesome/free-solid-svg-icons';
import Clock from './Clock';
import { useEffect, useState } from 'react';
import useModal from '../Context/modalContext';

function Navbar() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640)

  const selectedViolations = useModal((state) => state.selectedViolations)
  const openViolations = useModal((state) => state.openViolations)
  const closeViolations = useModal((state) => state.closeViolations)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (!isMobile) {
      setIsMenuOpen(false)
    }
  }, [isMobile]);

  return (
    <div className='parentMost'>
      {/* Include this script tag or install `@tailwindplus/elements` via npm: */}
      {/*  */}
      <nav className="z-10 shadow-xl absolute top-0 left-0 right-0 bg-black after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
        <div className="mx-auto max-w-7xl px-1 sm:px-2">
          <div className="relative flex h-16 items-center justify-between">
            <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
              {/* Mobile menu button*/}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                type="button"
                command="--toggle"
                commandfor="mobile-menu"
                className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500"
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  data-slot="icon"
                  aria-hidden="true"
                  className="size-6 in-aria-expanded:hidden"
                >
                  <path
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  data-slot="icon"
                  aria-hidden="true"
                  className="size-6 not-in-aria-expanded:hidden"
                >
                  <path
                    d="M6 18 18 6M6 6l12 12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
              <div className="flex shrink-0 items-center">
                <img
                  src={tvsLogo}
                  alt="TVS"
                  className="h-8 w-auto"
                />
              </div>

            </div>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">

              <div className="hidden sm:ml-6 sm:block">
                <div className="flex">
                  {/* Current: "bg-gray-950/50 text-white", Default: "text-gray-300 hover:bg-white/5 hover:text-white" */}
                  {
                    selectedViolations &&
                    <>
                      <a
                        href="#home"
                        id='homeAnchor'
                        aria-current="page"
                        className="rounded-md bg-gray-950/50 px-3 py-2 text-sm font-medium text-white"
                      >
                        Home
                      </a>
                      <a
                        href="#features"
                        id='featuresAnchor'
                        className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                      >
                        Features
                      </a>
                      <a
                        href="#team"
                        id='teamAnchor'
                        className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                      >
                        Team
                      </a>
                    </>
                  }

                  {/* IF USER OR ADMIN LOGGED IN THEN login BUTTON WILL BE SHOWN ELSE LOGOUT (THROUGH ZUSTAND STORE) */}
                  <Link
                    to='/login'
                    id='loginAnchor'
                    className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                  >
                    Login
                  </Link>

                  <div
                    className=" extra flex gap-3 flex-wrap items-center rounded-md px-3 py-2 text-sm text-white"
                  >
                    <a
                      href="#"
                      className="scale-140"
                    >
                      <FontAwesomeIcon icon={faBell} />
                    </a>
                    <a href='#' className='w-6 h-6 rounded-full border flex justify-center items-center'><FontAwesomeIcon icon={faUser} /></a>

                    {/* IF ADMIN LOGGED IN THEN KEEP AS IT IS ELSE LOGGED IN USER NAME FROM ZUSTAND STORE */}
                    <div>
                      <p className='text-xs md:text-[12px]'>Admin</p>
                      <p className='md:text-[8px] text-[6px]'>Traffic Control Room</p>
                    </div>

                    <Clock />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {isMenuOpen && <el-disclosure id="mobile-menu">
          <div className="space-y-1 px-2 pt-2 pb-3">
            {/* Current: "bg-gray-950/50 text-white", Default: "text-gray-300 hover:bg-white/5 hover:text-white" */}
            <a
              href="#home"
              aria-current="page"
              className="block rounded-md bg-gray-950/50 px-3 py-2 text-base font-medium text-white"
            >
              Home
            </a>
            <a
              href="#features"
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
            >
              Features
            </a>
            <a
              href="#team"
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
            >
              Team
            </a>
            <Link
              to='/login'
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
            >
              Login
            </Link>
            <NavLink onClick={() => openViolations()} to='/admin-dashboard' className={({ isActive }) => `active ${isActive ? 'bg-[#6B6B6B]' : 'hover:bg-white/10'} flex items-center gap-2 p-2 rounded-lg hover:scale-100 !important px-4 text-white`}>
              <FontAwesomeIcon icon={faList} />
              Dashboard
            </NavLink>

            <NavLink onClick={() => closeViolations()} to='/violations' className={({ isActive }) => `active ${isActive ? 'bg-[#6B6B6B]' : 'hover:bg-white/10'} flex items-center gap-2 p-2 rounded-lg hover:scale-100 !important px-4 text-white`}>
              <FontAwesomeIcon icon={faHandPaper} />
              Violations
            </NavLink>
          </div>
        </el-disclosure>}
      </nav>
    </div>
  )
}

export default Navbar