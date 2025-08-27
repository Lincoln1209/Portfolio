import React from 'react'

const Button = ({children, className}) => {
  return (
    <div>
        <button className={`text-black bg-white py-3 px-8 rounded-sm cursor-pointer ${className}`}>
            {children}
        </button>
    </div>
  )
}

export default Button