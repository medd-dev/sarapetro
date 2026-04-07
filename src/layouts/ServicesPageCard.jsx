import React from 'react'
import { FaArrowRight } from "react-icons/fa";

const ServicesPageCard = ({id,title,description,icon,image}) => { 

  return (
    <div className='group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2'>
        <div className='relative h-56 overflow-hidden'>
            <img src={image} alt="" className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500'/>
            <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent'></div>

            <div className='absolute top-6 left-6'>
                <div className='"w-11 h-11 bg-white/95 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300'>
                    <span className='w-11 h-10 flex items-center justify-center text-2xl text-orange-600'>{icon}</span>
                </div>
            </div>

            <div className='absolute top-6 right-6'>
                <div className='w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center shadow-lg'>
                    <span className="text-white font-bold text-lg">
                          {String(id + 1).padStart(2, '0')}
                    </span>
                </div>
            </div>

        </div>

        <div className="p-8">
                    <h3 className="text-2xl font-bold mb-4 text-orange-600">{title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{description}</p>
                    
                    <button className="flex items-center text-orange-600 font-semibold group-hover:text-red-600 transition-colors">
                      Learn More
                      <FaArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </button>
        </div>


    </div>
  )
}

export default ServicesPageCard