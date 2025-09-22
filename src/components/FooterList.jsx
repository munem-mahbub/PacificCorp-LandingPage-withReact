import React from 'react'

const FooterList = ({title,children, className}) => {
  return (
    <div>
        <h6 className='text-lg font-bold mb-6 text-[#313131]'>{title}</h6>
        <div className={`leading-12 ${className}`}>
            {children}
        </div>
    </div>
  )
}

export default FooterList