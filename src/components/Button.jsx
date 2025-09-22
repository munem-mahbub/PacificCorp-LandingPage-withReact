import React from 'react'

const Button = ({className,children}) => {
  return (
    <>
    <button className={`p-[15px] bg-[#89D32A] text-white font-bold rounded-[10px] transform transition duration-150 hover:scale-110 active:scale-100 active:bg-[#76bd25] cursor-pointer ${className}`}>{children}</button>
    </>
  )
}

export default Button