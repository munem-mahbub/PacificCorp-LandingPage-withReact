import React from 'react'
import StarIcons from "../assets/StarIcons.png"
import tickIcon from "../assets/tickIcon.svg"

const ReviewBox = ({text, customerPic, customerName}) => {
  return (
    <>
    <div className='flex flex-col justify-center items-center w-[369px] h-[342px] mb-[130px] shadow-lg hover:scale-110 transition duration-600'>
        <div className='items-start'>
            <img src={StarIcons} alt="" />
        <p className='w-[258px] h-[128px] mt-5'>{text}</p>
        <div className='flex items-center gap-4'>
            <img src={customerPic} alt="" />
            <div>
                <h5 className='text-xl font-semibold'>{customerName}</h5>
                <div className='flex items-center gap-2'>
                    <img src={tickIcon} alt="" />
                    <small className='italic'>Verified Customer</small>
                </div>
            </div>
        </div>
        </div>
    </div>
    </>
  )
}

export default ReviewBox