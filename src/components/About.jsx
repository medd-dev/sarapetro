import React from 'react'
import aboutImg from '../assets/img/presentation.jpg'

const About = () => {
  return (
    <section className='bg-orange-100 py-16 px-6 md:px-16 flex flex-col md:flex-row  justify-center gap-10'>
        {/* left content */}
        <div className='w-full md:w-2/5 flex items-center justify-center md:justify-end'>
            <img src={aboutImg} alt="" className='w-4/5 rounded-xl shadow-xl object-cover'/>
        </div>
        {/* right content */}
        <div className='w-full md:w-3/5 flex flex-col mx-12 items-start text-left'>
            <h3 className='text-3xl md:text-5xl text-orange-600 font-semibold mb-10 md:mb-28'>A Propos de Nous</h3>
            <p className='max-w-90 md:max-w-xl text-gray-600 mb-8'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum ad magnam perferendis aliquid doloremque cupiditate unde maiores, tempore numquam? Impedit omnis amet eveniet sapiente officia quia earum ipsam doloribus ea culpa illo magni commodi, tenetur tempora est consequuntur, eos neque recusandae quis tempore numquam? Impedit omnis amet eveniet sapiente officia quia earum ipsam doloribus ea culpa illo magni commodi, tenetur tempora est consequuntur, eos neque recusandae quistempore numquam? Impedit omnis amet eveniet sapiente officia quia earum ipsam doloribus ea culpa illo magni commodi, tenetur tempora est consequuntur, eos neque recusandae quis.
            </p>
            <p className='max-w-90 md:max-w-xl text-gray-600'>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim odio nostrum illo, sit animi nam, autem perspiciatis quae laborum esse omnis, commodi ratione.
            </p>
        </div>
    </section>
  )
}

export default About