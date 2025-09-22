import React from 'react'
import InputBox from './InputBox'
import Button from './Button'

const EmailSection = ({className}) => {
  return (
    <>
    <div className={`flex flex-col justify-center items-center bg-[#313131] ${className}`}>
        <h2 className='w-[893px] text-[40px] font-bold text-center text-white'>Ready To Get Insured? Submit Your Request And Hear Back As Soon As Tomorroe.</h2>
        <div className='flex gap-2 mt-5 mb-7.5'>
            <InputBox/>
            <Button>Get Started</Button>
        </div>
        <p className='w-[555px] text-center text-white'>Get a response tomorrow if you submit by 9pm today. If we received after 9pm will get a reponse the following day.</p>
    </div>
    </>
  )
}

export default EmailSection