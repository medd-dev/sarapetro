import React from 'react'
import secImg from '../assets/img/user1.jpg.jpeg'
import { FaHelmetSafety } from "react-icons/fa6";
import { GiClothes, GiWinterGloves,GiRubberBoot } from "react-icons/gi";

const Security = () => {
  return (
    <section className='bg-orange-100 py-16 px-6 md:px-16 flex flex-col-reverse md:flex-row  justify-center gap-10'>
        {/* left content */}
                <div className='w-full md:w-3/5 flex items-center justify-center md:justify-end'>
                    <img src={secImg} alt="" className='w-4/5 rounded-xl shadow-xl object-cover'/>
                </div>
                {/* right content */}
                <div className='w-full md:w-3/5 flex flex-col mx-12 items-start text-left'>
                    <h3 className='text-3xl md:text-5xl text-orange-600 font-semibold mb-10 md:mb-20 max-w-sm lg:max-w-xl'>L'accent sur la securite de nos colaborateurs</h3>
                    <div className='flex justify-center gap-4 mb-6'>
                        <div><GiClothes className='text-4xl text-orange-600'/></div>
                        <div>
                            <h3 className='text-orange-600 font-semibold text-2xl'>Tenue</h3>
                            <p className='max-w-90 md:max-w-xl text-gray-600'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim odio nostrum illo, sit animi nam, autem perspiciatis quae laborum esse omnis, commodi ratione.</p>
                        </div>
                    </div>

                    <div className='flex justify-center gap-4 mb-6'>
                        <div><FaHelmetSafety className='text-4xl text-orange-600'/></div>
                        <div>
                            <h3 className='text-orange-600 font-semibold text-2xl'>Casque</h3>
                            <p className='max-w-90 md:max-w-xl text-gray-600'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim odio nostrum illo, sit animi nam, autem perspiciatis quae laborum esse omnis, commodi ratione.</p>
                        </div>
                    </div>

                    <div className='flex justify-center gap-4 mb-6'>
                        <div><GiWinterGloves className='text-4xl text-orange-600'/></div>
                        <div>
                            <h3 className='text-orange-500 font-semibold text-2xl'>Gants</h3>
                            <p className='max-w-90 md:max-w-xl text-gray-600'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim odio nostrum illo, sit animi nam, autem perspiciatis quae laborum esse omnis, commodi ratione.</p>
                        </div>
                    </div>

                    <div className='flex justify-center gap-4'>
                        <div><GiRubberBoot className='text-4xl text-orange-600'/></div>
                        <div>
                            <h3 className='text-orange-600 font-semibold text-2xl'>Chaussures</h3>
                            <p className='max-w-90 md:max-w-xl text-gray-600'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim odio nostrum illo, sit animi nam, autem perspiciatis quae laborum esse omnis, commodi ratione.</p>
                        </div>
                    </div>
                    
                </div>
    </section>
  )
}

export default Security