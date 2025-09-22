import React from 'react'
import FooterLogo from "../assets/FooterLogo.png"
import { RiGoogleFill } from "react-icons/ri";
import { RiTwitterFill } from "react-icons/ri";
import { RiInstagramLine } from "react-icons/ri";
import { RiLinkedinBoxFill } from "react-icons/ri";
import FooterList from './FooterList';

const FooterSection = () => {
  return (
    <>
    <div className='py-[130px] flex justify-between'>
        <div>
            <img src={FooterLogo} alt="" />
            <p className='w-[263px] mt-3.75 mb-8'>Build a modern and creative website with crealand</p>
            <div className='flex gap-1.5'>
                <RiGoogleFill className='transition duration-150 hover:scale-150 cursor-pointer'/>
                <RiTwitterFill className='transition duration-150 hover:scale-150 cursor-pointer'/>
                <RiInstagramLine className='transition duration-150 hover:scale-150 cursor-pointer'/>
                <RiLinkedinBoxFill className='transition duration-150 hover:scale-150 cursor-pointer'/>
            </div>
        </div>
        <FooterList title="Product">
                <ul>
                    <li className='transform transition duration-300 hover:scale-110 cursor-pointer'>Landingpage</li>
                    <li className='transform transition duration-300 hover:scale-110 cursor-pointer'>Features</li>
                    <li className='transform transition duration-300 hover:scale-110 cursor-pointer'>Documentation</li>
                    <li className='transform transition duration-300 hover:scale-110 cursor-pointer'>Referral Program</li>
                    <li className='transform transition duration-300 hover:scale-110 cursor-pointer'>Pricing</li>
                </ul>
            </FooterList>
        <FooterList title="Services">
                <ul>
                    <li className='transform transition duration-150 hover:scale-105 cursor-pointer'>Documentation</li>
                    <li className='transform transition duration-150 hover:scale-105 cursor-pointer'>Design</li>
                    <li className='transform transition duration-150 hover:scale-105 cursor-pointer'>Themes</li>
                    <li className='transform transition duration-150 hover:scale-105 cursor-pointer'>Illustrations</li>
                    <li className='transform transition duration-150 hover:scale-105 cursor-pointer'>UI Kit</li>
                </ul>
            </FooterList>
        <FooterList title="Company">
                <ul>
                    <li>About</li>
                    <li>Terms</li>
                    <li>Privacy Policy</li>
                    <li>Career</li>
                </ul>
            </FooterList>
            <FooterList title="More">
                <ul>
                    <li>Documentation</li>
                    <li>License</li>
                    <li>Changelog</li>
                </ul>
            </FooterList>
    </div>
    </>
  )
}

export default FooterSection