import React from 'react'
import Logo from "../assets/Logo.png"
import Button from './Button'

const NavBar = ({className}) => {
  return (
    <>
    <div className={`flex justify-between items-center my-[45px] ${className}`}>
        <img src={Logo} alt="Logo Image" />
        <ul className='flex gap-10'>
            <li className='transition duration-150 hover:scale-105 cursor-pointer'>Home</li>
            <li className='transition duration-150 hover:scale-105 cursor-pointer'>Pages</li>
            <li className='transition duration-150 hover:scale-105 cursor-pointer'>Services</li>
            <li className='transition duration-150 hover:scale-105 cursor-pointer'>Portfolio</li>
            <li className='transition duration-150 hover:scale-105 cursor-pointer'>Blog</li>
            <li className='transition duration-150 hover:scale-105 cursor-pointer'>Contact Us</li>
        </ul>
        <Button>Call Now</Button>
    </div>
    </>
  )
}

export default NavBar