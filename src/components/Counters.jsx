import React from 'react'

const Counters = () => {
  return (
    <div className='bg-orange-100 py-16  flex flex-col md:flex-row items-center justify-center gap-10 mx-auto'>
        
            <div className='flex-1 md:border-r border-orange-600 flex flex-col items-center'>
                <h2 className='text-3xl md:text-6xl font-semibold text-orange-600 md:mb-2'>+54</h2>
                <p>Stations services</p>
            </div>
            <div className='flex-1 md:border-r border-orange-600 flex flex-col items-center'>
                <h2 className='text-3xl md:text-6xl font-semibold text-orange-600 md:mb-2'>+10M</h2>
                <p>Litres distribués mensuellement</p>
            </div>
            <div className='flex-1 md:border-r border-orange-600 flex flex-col items-center'>
                <h2 className='text-3xl md:text-6xl font-semibold text-orange-600 md:mb-2'>+30K</h2>
                <p>Gaz butanes</p>
            </div>
            <div className='flex-1 md:border-r border-orange-600 flex flex-col items-center'>
                <h2 className='text-3xl md:text-6xl font-semibold text-orange-600 md:mb-2'>+25</h2>
                <p>Années d'excellence</p>
            </div>
            <div className='flex-1 md:border-r border-orange-600 flex flex-col items-center'>
                <h2 className='text-3xl md:text-6xl font-semibold text-orange-600 md:mb-2'>+100K</h2>
                <p>Clients satisfaits</p>
            </div>
        
    </div>
  )
}

export default Counters