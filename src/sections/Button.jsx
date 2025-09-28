import React from 'react'

const Button = ({ label,
  iconUrl,
  backgroundColor,
  textColor,
  borderColor,
  fullWidth, }) => {
  return <>
    <button className={`flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105


    ${backgroundColor
        ? `${backgroundColor} ${textColor} ${borderColor}`
        : "bg-coral-blue text-white border-coral-blue"
      } rounded-full ${fullWidth && "w-full"}
    `}>
      {label}
      {iconUrl && <img src={iconUrl} alt="iconurl" className='ml-2 rounded-full w-5 h-5' />}
    </button>
  </>
}

export default Button