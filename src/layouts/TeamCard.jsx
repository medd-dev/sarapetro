import React from 'react'

const TeamCard = ({profil,name,position,desc}) => {
  return (
    <div className='bg-white py-7 px-10 rounded-xl shadow-md'>
        <div className='flex items-start gap-4 mb-5'>
            <div>
                <img src={profil} alt="" className='w-35 h-35 rounded-full object-cover'/>
            </div>
            <div className='space-y-1'>
                <h2 className='text-xl font-semibold text-orange-600'>{name}</h2>
                <h3 className='text-base text-black font-semibold'>{position}</h3>
            </div>
        </div>
        <p className='text-gray-600 text-sm font-medium'>{desc}</p>
    </div>
  )
}

export default TeamCard