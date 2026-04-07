import React from 'react'

const WhyUsCard = ({imag, title,desc}) => {
  return (
    <div className='bg-white p-4 rounded-lg shadow hover:shadow-lg space-y-4 transition overflow-hidden'>
        <img src={imag} alt="" className='w-full object-cover rounded h-40'/>
        <h3 className='text-2xl font-semibold text-orange-600'>{title}</h3>
        <p>{desc}</p>
        <button className='mt-4 w-full bg-orange-600 rounded-md text-white py-3 px-4 text-sm font-medium transition'>En savoir plus</button>
    </div>
  )
}

export default WhyUsCard