"use client"
import React, { useState } from 'react'

function header() {

  const [open , setOpen] = useState<boolean>(false)

  return (
    <div className='w-full shadow-md pl-3 pr-3 lg:pl-10 lg:pr-30 fixed z-9 bg-white'>
      <div className="w-full flex items-center justify-between">
        <div className="hover:cursor-pointer">
            <img src="/navbaricon.png" alt="" className='h-[78px] w-[100px]'/>
        </div>
        <div className="items-center gap-10 hidden lg:flex">
            <div className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 
           after:w-0 after:h-1 after:bg-black hover:cursor-pointer after:rounded-full
           hover:after:w-full after:transition-all after:duration-600">Home</div>
            <div className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 
           after:w-0 after:h-1 after:bg-black hover:cursor-pointer after:rounded-full
           hover:after:w-full after:transition-all after:duration-600">Shop</div>
            <div className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 
           after:w-0 after:h-1 after:bg-black hover:cursor-pointer after:rounded-full
           hover:after:w-full after:transition-all after:duration-600">About Us</div>
            <div className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 
           after:w-0 after:h-1 after:bg-black hover:cursor-pointer after:rounded-full
           hover:after:w-full after:transition-all after:duration-600">FAQ</div>
            <div className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 
           after:w-0 after:h-1 after:bg-black hover:cursor-pointer after:rounded-full
           hover:after:w-full after:transition-all after:duration-600">Blog</div>
            <div className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 
            after:w-0 after:h-1 after:bg-black hover:cursor-pointer after:rounded-full
            hover:after:w-full after:transition-all after:duration-600">Contact Us</div>
            <div className="hover:cursor-pointer">
                <img src="/navbar.png" alt="" />
            </div>
        </div>
        <div className="block lg:hidden"
        onClick={() => setOpen(!open)}>
          { open ? <span>close</span> : <span>open</span> }
        </div>
      </div>
      {
        open && (
          <div className="absolute right-0 w-full h-screen backdrop-blur-2xl bg-opacity-50 flex items-center justify-center">
            <div className="w-[50%] h-[50%] flex flex-col items-center gap-5">
              <p>Home</p>
              <p>Shop</p>
              <p>About Us</p>
              <p>FAQ</p>
              <p>Blog</p>
              <p>Contact Us</p>
            </div>
          </div>
        )
      }
    </div>
  )
}

export default header
