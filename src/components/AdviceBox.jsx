import React from 'react'
import Row2_1 from "../assets/Row2_1.png"
import Row2_2 from "../assets/Row2_2.png"
import Row2_3 from "../assets/Row2_3.png"
import Flex from './Flex'

const AdviceBox = () => {
  return (
    <>
    <Flex>
        <div>
            <img src={Row2_1} alt="" className='w-[370px] h-[460px]'/>
        </div>
        <div className='flex flex-col items-center'>
            <img src={Row2_2} alt="" className='w-[370px] h-[232px]'/>
            <h4 className='w-[316px] text-[25px] font-semibold text-center p-4'>How to prevent and protect your family from Carbon monoxide</h4>
            <p className='w-[308px] text-center'>We share common trends, strategies ideas, opinion, short & log stories from the team behind company.</p>
        </div>
        <div>
            <img src={Row2_3} alt="" className='w-[370px] h-[460px]'/>
        </div>
    </Flex>
    </>
  )
}

export default AdviceBox