import React from 'react'
import HouseIcon from "../assets/HouseIcon.png"
import HandIcon from "../assets/HandIcon.png"
import CarIcon from "../assets/CarIcon.png"
import Box from './Box';
import Flex from './Flex';

const ServiceContainer = () => {
  return (
    <>
    <Flex>
        <Box className={"w-[370px] h-[377px] shadow-[0_10px_20px_rgba(0,0,0,0.05)] mt-[155px] mb-[130px]"}
    iconImg={HouseIcon}
    title="Home insurance"
    paragraph={"Home insurance is a type of insurance policy that provides cover for your home"}
    linkSlogan="Learn More"
    />
    <Box className={"w-[370px] h-[377px] shadow-[0_10px_20px_rgba(0,0,0,0.05)] mt-[48px] mb-[237px]"}
    iconImg={HandIcon}
    title="Life Insurance"
    paragraph={"Helping you bridge gaps in your health care coverage during times of transition"}
    linkSlogan="Learn More"
    />
    <Box className={"w-[370px] h-[377px] shadow-[0_10px_20px_rgba(0,0,0,0.05)] mt-[155px] mb-[130px]"}
    iconImg={CarIcon}
    title="Car Insurance"
    paragraph={"Car insurance is a type of insurance policy that provides cover for your car."}
    linkSlogan="Learn More"
    />
    </Flex>
    </>
  )
}

export default ServiceContainer