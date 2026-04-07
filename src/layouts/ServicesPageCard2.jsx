import React from 'react'

const ServicesPageCard2 = ({title, desc, icon, texte1,texte2,texte3}) => {
  return (
    <div className='bg-white rounded-2xl shadow-md p-6 text-left space-y-3 max-w-xl'>
        <h2 className='text-2xl text-orange-600 mb-4 font-medium'>{title}</h2>
        <p className=''>{desc}</p>
        <div className='flex-col inline-flex items-start'>
            <div className='items-center justify-center gap-2 flex'>
                <div className='text-orange-600'>{icon}</div>
                <p className='text-gray-800'>{texte1}</p>
            </div>
            <div className='items-center justify-center gap-2 inline-flex'>
                <div className='text-orange-600'>{icon}</div>
                <p className='text-gray-800'>{texte2}</p>
            </div>
            <div className='items-center justify-center gap-2 inline-flex'>
                <div className='text-orange-600'>{icon}</div>
                <p className='text-gray-800'>{texte3}</p>
            </div>
        </div>
    </div>
  )
}

export default ServicesPageCard2