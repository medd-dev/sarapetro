import React from 'react'
import img2 from '../assets/img/station1.jpg.jpeg'
import img3 from '../assets/img/station2.jpg.jpeg'
import img4 from '../assets/img/station5.jpg.jpeg'
import ProjectLeftCard from '../layouts/ProjectLeftCard'
import ProjectRightCard from '../layouts/ProjectRightCard'

// const project = [
//     {
//         imag:'/src/assets/img/station2.jpg', ville:'Bouake', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.',
//     }
// ]

const Projects = () => {
  return (
    <section className='bg-orange-100 py-16 px-6 md:px-28 flex flex-col items-center justify-center'>
        <h2 className='text-3xl md:text-5xl text-orange-600 mb-8 text-center font-semibold'>Nos recents projets</h2>
        <p className='w-full md:max-w-3xl text-sm md:text-base text-center mb-7'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.
        </p>

        <div>
            <ProjectLeftCard imag={img2} ville={'Bouake'} desc={'Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.'}/>

            <ProjectRightCard imag={img3} ville={'Yamoussoukro'} desc={'Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor'}/>

            <ProjectLeftCard imag={img4} ville={'Odienne'} desc={'Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit.'}/>

            <ProjectRightCard imag={img2} ville={'Bonoufla'} desc={'Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor'}/>
        </div>

        <button className='bg-red-700 rounded-md text-white cursor-pointer mt-14 py-3 px-14 shadow-[5px_5px_0px_0px_rgba(0,0,0)]'>Voir tous nos projets</button>
    </section>
  )
}

export default Projects