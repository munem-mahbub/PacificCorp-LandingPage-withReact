import React from 'react';
import { FaArrowRight } from "react-icons/fa";

const Box = ({iconImg, title, paragraph, linkSlogan, className, classNameHidden}) => {
  return (
    <>
    <div className={`flex flex-col text-center justify-center items-center rounded-[10px] ${className}`}>
        <img src={iconImg} alt="" />
        <h3 className='text-[25px] font-bold mt-7.5'>{title}</h3>
        <p className='w-[280px] pt-5 pb-2'>{paragraph}</p>
        <div className={`flex items-center gap-1.25 ${classNameHidden}`}>
            <h5 className='font-bold'>{linkSlogan}</h5>
            <FaArrowRight/>
        </div>
    </div>
    </>
  )
}

export default Box