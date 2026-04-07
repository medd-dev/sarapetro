import React from 'react'
import bannerImg from '../assets/img/station4.jpg'

const Banner = () => {
  return (
    <div className="relative min-h-[60vh] flex justify-center items-center text-center bg-[url('/src/assets/img/station3.jpg.jpeg')] bg-cover bg-center">
        <div className='absolute inset-0 bg-black/60'></div>
        <div className='relative z-10 w-full md:w-2/4 bg-black/50 text-white p-5 mx-5 space-y-5 rounded-md'>
            <h2 className='text-orange-600 text-3xl'>Chaque Detail comptes</h2>
            <p className=''>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsa reiciendis quod autem. Nisi ducimus rem quia cum itaque officiis culpa iste temporibus, maxime ipsam quod repellendus saepe, repellat voluptates? Perspiciatis tempore magnam non assumenda eum, eaque velit corporis obcaecati consequuntur deleniti recusandae officia error explicabo!
            </p>
            <button className='bg-orange-600 py-3 px-14 rounded-xl text-white '>En savoir plus</button>
        </div>
    </div>
  )
}

export default Banner