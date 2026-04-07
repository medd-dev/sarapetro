import React from 'react'
import WhyUsCard from '../layouts/WhyUsCard'

const raison = [
    {
        imag : 'src/assets/img/station3.jpg.jpeg', title:'Carburant de qualité', desc:'Nos produits sont filtres a plusieurs niveaux avant detre servir a nos aimble clients'
    },
    {
        imag : 'src/assets/img/presentation.jpg', title:'Stock suffisant', desc:'Presque impossible detre en rupture de stock dans nos differente station service'
    },
    {
        imag : 'src/assets/img/bouteille5.jpg.jpeg', title:'état des bouteilles', desc:'Toutes nos bouteilles de gaz sont casiment noeuf et tres bon etat'
    },
]

const WhyUs = () => {
  return (
    <section className='bg-orange-100 py-16 px-6 md:px-28 text-center'>
        <h2 className='text-3xl md:text-5xl text-orange-600 font-semibold mb-16'>Pourquoi Nous</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
            {raison.map((item, index)=>(
                <WhyUsCard key={index} {...item} />
            ))}
        </div>
    </section>
  )
}

export default WhyUs