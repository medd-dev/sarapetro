import React from 'react'
import { FaOilCan,FaGasPump,FaCarBattery, } from "react-icons/fa";
import { GoDiscussionClosed } from "react-icons/go";
import { RiOilFill } from "react-icons/ri";
import ServiceCard from '../layouts/ServiceCard';
import { BsFire } from "react-icons/bs";

const service = [
    {icon:<FaGasPump />,title:'Carburant',desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis debitis quas assumenda.',},
    {icon:<BsFire />,title:'Gaz butane',desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis debitis quas assumenda.',},
    {icon:<FaCarBattery />,title:'Entretien',desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis debitis quas assumenda.',},
    {icon:<FaOilCan />,title:'Vidange',desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis debitis quas assumenda.',},
    {icon:<RiOilFill />,title:'Huile',desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis debitis quas assumenda.',},
    {icon:<GoDiscussionClosed />,title:'Conseil',desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis debitis quas assumenda.',},
]

const Services = () => {
  return (
    <section className='bg-orange-100 py-16 px-6 md:px-28 text-center'>
        <h3 className='text-3xl md:text-5xl font-semibold text-orange-600 mb-14'>Nos services</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
            {service.map((item, index)=>(
                <ServiceCard key={index} {...item} />
            ))}
        </div>
    </section>
  )
}

export default Services