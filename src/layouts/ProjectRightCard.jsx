import React from 'react'

const ProjectRightCard = ({imag, ville, desc}) => {
  return (
    <div className='flex flex-col-reverse md:flex-row justify-between mt-20'>
        {/* image section */}
        <div className='w-full md:w-2/5'>
            <img src={imag} alt="" className='shadow-[20px_20px_0px_0px_rgba(172,0,0)] rounded-md'/>
        </div>
        {/* content section */}
        <div className='w-full md:w-2/4 space-y-12 mt-14 md:mt-0'>
            <div>
                <button className='bg-red-700 px-14 py-3 rounded-full text-white'>{ville}</button>
            </div>
            <p>{desc}</p>
        </div>
    </div>
  )
}

export default ProjectRightCard