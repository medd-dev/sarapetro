import React from 'react'

const ServiceCard = ({icon, title, desc}) => {
  return (
    <div className='p-10 bg-white rounded-2xl shadow-md text-center space-y-4 hover:bg-orange-600 text-orange-600 hover:text-white hover:translate-y-1.5 duration-300'>
        <div className='inline-flex text-5xl'>{icon}</div>
        <h3 className='text-3xl font-semibold'>{title}</h3>
        <p className='text-gray-600 inline-flex text-left max-w-60'>{desc}</p>
    </div>
  )
}

export default ServiceCard