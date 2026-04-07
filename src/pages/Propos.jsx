import React from 'react'
import aboutImg from '../assets/img/presentation.jpg'
import TeamCard from '../layouts/TeamCard'
import pdg from '../assets/img/pdg.jpg'
import abdramane from '../assets/img/abdramane.jpeg'
import vath from '../assets/img/vat.jpg'
import becho from '../assets/img/becho1.jpeg'
import yeo from '../assets/img/yeo1.jpeg'
import badra from '../assets/img/imgAno1.jpg'

const ourTeam = [
    {
        profil:pdg,name:'Sanissy Toure', position:'PDG', desc:'Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor',
    },
    {
        profil:abdramane,name:'Abdramane Toure', position:'PDG', desc:'Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        profil:vath,name:'Vath Toure', position:'PDG', desc:'Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor',
    },
    {
        profil:becho,name:'Achi Becho', position:'PDG', desc:'Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor',
    },
    {
        profil:yeo,name:'M. Yeo H', position:'PDG', desc:'Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor',
    },
    {
        profil:badra,name:'Badra Ali Toure', position:'PDG', desc:'Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor accusantium recusandae. Quia, quibusdam? Totam, aliquid? Officia, veritatis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt omnis illum dolor',
    },
]



const Propos = () => {
  return (
    <section className='bg-orange-100 py-28 md:py-32 px-6 lg:px-24 xl:px-32'>
      {/* first section */}
              <div className='flex flex-col-reverse md:flex-row items-center gap-10 md:gap-0'>
                  <div className='w-full md:w-3/5 flex items-center justify-center md:justify-end'>
                      <img src={aboutImg} alt="" className='w-4/5 rounded-xl shadow-xl object-cover'/>
                  </div>
              {/* right content */}
              <div className='w-full md:w-2/5 flex flex-col mx-12 items-start text-left'>
                  <h3 className='text-3xl md:text-5xl text-orange-600 font-semibold mb-10 md:mb-28'>A Propos de nous</h3>
                  <p className='max-w-90 md:max-w-xl text-gray-600 mb-8'>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum ad magnam perferendis aliquid doloremque cupiditate unde maiores, tempore numquam? Impedit omnis amet eveniet sapiente officia quia earum ipsam doloribus ea culpa illo magni commodi, tenetur tempora est consequuntur, eos neque recusandae quis tempore numquam? Impedit omnis amet eveniet sapiente officia quia earum ipsam doloribus ea culpa illo magni commodi, tenetur tempora est consequuntur, eos neque recusandae quistempore numquam? Impedit omnis amet eveniet sapiente officia quia earum ipsam doloribus ea culpa illo magni commodi, tenetur tempora est consequuntur, eos neque recusandae quis.magni commodi, tenetur tempora est consequuntur, eos neque recusandae quis tempore numquam? Impedit omnis amet eveniet sapiente officia quia earum .
                  </p>
                  <p className='max-w-90 md:max-w-xl text-gray-600'>
                      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim odio nostrum illo, sit animi nam, autem perspiciatis quae laborum esse omnis, commodi ratione.magni commodi, tenetur tempora est consequuntur, eos neque recusandae quis tempore numquam? Impedit omnis amet eveniet sapiente officia quia earum ipsam doloribus ea culpa illo magni commodi, 
                  </p>
              </div>
              </div>

              {/* Our values */}

              <div>
                <h3 className='text-3xl md:text-5xl text-orange-600 font-semibold mb-10 md:mb-20 mt-20'>Nos valeurs</h3>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>

                  <div className='p-5 bg-orange-300 text-gray-600 rounded-2xl shadow-xl'>
                      <h3 className='text-xl text-orange-600 mb-2 font-semibold'>Excellence</h3>
                      <p>Nous nous efforçons d'atteindre les plus hauts standards dans tous les aspects de notre service, de la qualité du carburant au service à la clientèle, en veillant à ce que chaque visite soit efficace, sûre et satisfaisante tout en établissant une confiance durable et en offrant une expérience toujours positive à tous nos clients.</p>
                  </div>

                  <div className='p-5 bg-orange-300 text-gray-600 rounded-2xl shadow-xl'>
                      <h3 className='text-xl text-orange-600 mb-2 font-semibold'>Integrité</h3>
                      <p>Nous menons nos activités avec honnêteté, transparence et éthique dans chaque transaction, en établissant des relations solides avec nos clients et partenaires tout en veillant à ce que l'équité, la responsabilité et la confiance restent au cœur de tout ce que nous faisons au quotidien.</p>
                  </div>

                  <div className='p-5 bg-orange-300 text-gray-600 rounded-2xl shadow-xl'>
                      <h3 className='text-xl text-orange-600 mb-2 font-semibold'>Fiabilité</h3>
                      <p>Nous offrons une qualité constante et un service fiable sur lesquels nos clients peuvent compter jour après jour, garantissant que chaque visite réponde à des normes élevées de performance, de fiabilité et d'efficacité, tout en assurant des trajets fluides, sûrs et sans interruption pour tous.</p>
                  </div>

                  <div className='p-5 bg-orange-300 text-gray-600 rounded-2xl shadow-xl'>
                      <h3 className='text-xl text-orange-600 mb-2 font-semibold'>Innovation</h3>
                      <p>Nous adoptons les nouvelles technologies et méthodes pour offrir des services plus performants et plus efficaces à nos clients, en améliorant continuellement nos opérations afin d'accroître la rapidité, la commodité et la fiabilité, tout en répondant à l'évolution des besoins et en offrant une expérience moderne et fluide à chaque visite.</p>
                  </div>

                </div>

              </div>


              {/* our mission section */}
              <div>
                <h3 className='text-3xl md:text-5xl text-orange-600 font-semibold mb-10 md:mb-20 mt-20'>Nos missions</h3>
                <div className='space-y-10'>

                  <div className='flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0'>
                    <div className='w-3/4'>
                      <h2 className='text-2xl text-orange-600 font-semibold mb-4'>Stations</h2>
                      <p className='text-gray-600'>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolore iste veritatis et neque incidunt aliquid nihil. Ut dolorum natus, illum accusantium aspernatur, delectus, dolor cum rerum perferendis eius suscipit? Maiores possimus molestias illum dolores, sit dolorem eveniet ducimus! Dolorum aspernatur, aliquam deserunt saepe eligendi hic!
                      </p>
                    </div>
                    <div className='w-1/4 flex flex-col items-center gap-1'>
                      <h2 className='text-3xl md:text-5xl text-orange-600 font-medium'>+54</h2>
                      <p className='text-sm font-semibold'>Stations</p>
                    </div>
                  </div>

                  <div className='flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0'>
                    <div className='w-3/4'>
                      <h2 className='text-2xl text-orange-600 font-semibold mb-4'>Carburant</h2>
                      <p className='text-gray-600'>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolore iste veritatis et neque incidunt aliquid nihil. Ut dolorum natus, illum accusantium aspernatur, delectus, dolor cum rerum perferendis eius suscipit? Maiores possimus molestias illum dolores, sit dolorem eveniet ducimus! Dolorum aspernatur, aliquam deserunt saepe eligendi hic!
                      </p>
                    </div>
                    <div className='w-1/4 flex flex-col items-center gap-1'>
                      <h2 className='text-3xl md:text-5xl text-orange-600 font-medium'>+10M/L</h2>
                      <p className='text-sm font-semibold'>Carburant</p>
                    </div>
                  </div>

                  <div className='flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0'>
                    <div className='w-3/4'>
                      <h2 className='text-2xl text-orange-600 font-semibold mb-4'>Gaz Butanes</h2>
                      <p className='text-gray-600'>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolore iste veritatis et neque incidunt aliquid nihil. Ut dolorum natus, illum accusantium aspernatur, delectus, dolor cum rerum perferendis eius suscipit? Maiores possimus molestias illum dolores, sit dolorem eveniet ducimus! Dolorum aspernatur, aliquam deserunt saepe eligendi hic!
                      </p>
                    </div>
                    <div className='w-1/4 flex flex-col items-center gap-1'>
                      <h2 className='text-3xl md:text-5xl text-orange-600 font-medium'>+30K/B</h2>
                      <p className='text-sm font-semibold'>Gaz Butanes</p>
                    </div>
                  </div>

                  <div className='flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0'>
                    <div className='w-3/4'>
                      <h2 className='text-2xl text-orange-600 font-semibold mb-4'>Clients & Partenaires</h2>
                      <p className='text-gray-600'>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolore iste veritatis et neque incidunt aliquid nihil. Ut dolorum natus, illum accusantium aspernatur, delectus, dolor cum rerum perferendis eius suscipit? Maiores possimus molestias illum dolores, sit dolorem eveniet ducimus! Dolorum aspernatur, aliquam deserunt saepe eligendi hic!
                      </p>
                    </div>
                    <div className='w-1/4 flex flex-col items-center gap-1'>
                      <h2 className='text-3xl md:text-5xl text-orange-600 font-medium'>+100K</h2>
                      <p className='text-sm font-semibold'>Clients & Partenaires</p>
                    </div>
                  </div>

                </div>
              </div>


              {/* agents section */}
              <div className=''>
                <h3 className='text-3xl md:text-5xl text-orange-600 font-semibold mb-10 md:mb-20 mt-20'>Membres de la direction</h3>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16'>
                  {ourTeam.map((item, index) =>(
                    <TeamCard key={index} {...item} />
                  ))}
              </div>
              </div>
    </section>
  )
}

export default Propos