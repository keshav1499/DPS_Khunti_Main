import React, { useState } from 'react'

import { Link } from 'react-router-dom'
import { Menu } from '@mui/icons-material';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };


  return (

    <nav className='w-[100vw]'>

      <div className='container-fluid '>
        <div className="row hidden lg:flex lg:items-center lg:justify-between p-3 text-white bg-gradient-to-br from-green-800 to-gray-800">
          <div className="col-6 d-flex items-center">
            <h5 className='fw-bold '>Delhi Public School, Khunti</h5>
            
            
          </div>
          <div className="col-6 d-flex justify-content-end">
            <a href="https://github.com/keshav1499" target="_blank" className="btn shadow text-light fw-bold btn-sm btn-primary ms-2 me-2">Visit My Portfolio</a>


            <span className='d-flex justify-content-safe'>
             

            </span>
          </div>

        </div>

        <div className="lg:h-fit p-0 row navbar navbar-expand-lg d-flex bg-light ">
          <div className="container-fluid ">
            <span className='navbar-brand flex items-center'>

              <img src="https://res.cloudinary.com/dmfbnkb1q/image/upload/v1750427186/WhatsApp_Image_2025-03-22_at_20.29.53_62264967_quqixz.jpg" alt="" className='navbar-brand rounded-full  object-fill  w-[50px] lg:w-[80px]  ' />

              <div className=' flex-col justify-center hidden lg:flex'>
                <span className='font-bold '>Delhi Public School</span>
                <span className='small text-gray-500'>Khunti-835210</span>
              </div>
              <span className='lg:hidden block text-sm'>Delhi Public School</span>
            </span>


            <div className="flex " id="navbarNav">
              <ul className="navbar-nav hidden lg:flex align-items-center ">
                <Link to="/" className="nav-item">
                  <a className="nav-link " aria-current="page" href="#">HOME</a>
                </Link >
                <Link to='/aboutus' className="nav-item me-3">
                  <a className="nav-link" href="#">ABOUT US</a>
                </Link>
                <Link to="/faculty" className="nav-item">
                  <a className="nav-link " aria-current="page" href="#">FACULTY</a>
                </Link >
                <Link to="/students" className="nav-item">
                  <a className="nav-link " aria-current="page" href="#">STUDENTS</a>
                </Link >
                <Link to="/events" className="nav-item me-3">
                  <a className="nav-link" > EVENTS</a>
                </Link>
                <Link to="/curriculum" className="nav-item me-3">
                  <a className="nav-link" > ACADEMICS</a>
                </Link>
                <Link to="/moto" className="nav-item me-3">
                  <a className="nav-link" href="#">MISSON & MOTO</a>
                </Link>
                <Link to="/campus" className="nav-item me-3">
                  <a className="nav-link" href="#">GLIMPSE</a>
                </Link>
                <Link to="/recruitment" className="nav-item me-3">
                  <a className="nav-link" href="#">RECRUITMENT</a>
                </Link>
                
           
                <li className="nav-item  me-3">
                  <Link to="/find-us" className="btn shadow btn-primary text-light text-decoration-none">
                    <span>Find Us</span>
                  </Link>
                </li>

              </ul>
              <div className='d-lg-none d-block'>
                <Menu className='fw-bold fs-1 cursor-pointer ' onClick={()=>setIsOpen(true)}/>
              </div>
              <div
        className={`fixed top-0 right-0 h-full bg-gray-800 text-white p-4 w-64 transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out z-50`}
      >
        <div className="cursor-pointer text-2xl" onClick={toggleMenu}>
          &times;
        </div>
        <ul className="mt-8 space-y-4 flex flex-col gap-3">
          <Link to="/">
            <a href="#" className="text-white">
              HOME
            </a>
          </Link>
          <Link to="/aboutus">
            <a href="#" className="text-white">
            ABOUT US
            </a>
          </Link>
          <Link to="/faculty">
            <a href="#" className="text-white">
              FACULTY
            </a>
          </Link>
          <Link to="/students">
            <a href="#" className="text-white">
              STUDENTS
            </a>
          </Link>
          <Link to="/events" >
            <a href="#" className="text-white">
              EVENTS
            </a>
          </Link>
          <Link to="/curriculum" >
            <a href="#" className="text-white">
            
            ACADEMICS
            </a>
          </Link>
          <Link to="/moto">
            <a href="#" className="text-white">
              MISSION & MOTO
            </a>
          </Link>
          <Link to="/campus" onClick={toggleMenu}>
            <a href="#" className="text-white">
              GLIMPSE
            </a>
          </Link>
          <Link to="/recruitment" onClick={toggleMenu}>
            <a href="#" className="text-white">
              RECRUITMENT
            </a>
          </Link>
        
        
          <li>
            <Link to="/find-us" onClick={toggleMenu} className="btn bg-green-500 text-white">
              <span>FIND US</span>
            </Link>
          </li>
        </ul>
      </div>

            </div>
          </div>


        </div>


      </div>
    </nav>

  )
}

export default Navbar
