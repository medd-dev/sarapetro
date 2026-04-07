import React, { useEffect, useState } from 'react'
import img2 from '../assets/img/station1.jpg.jpeg'
import img3 from '../assets/img/station2.jpg.jpeg'
import img4 from '../assets/img/ce1.jpg.jpeg'
import { FaArrowRight } from "react-icons/fa";
import {AnimatePresence, delay, motion} from 'framer-motion'

const heroData = [
    {text:"Votre partenaire de confiance pour des carburants de qualité",subt: "Nous nous engageons à fournir des carburants de haute qualité et un service exceptionnel, afin que chaque client bénéficie d'une expérience sûre, fiable et efficace lors de sa visite dans notre station, quels que soient l'heure ou le trajet prévu.", image: img2},
    {text:"Des solutions énergétiques fiables sur lesquelles vous pouvez compter",subt:"Dans notre station, nous nous efforçons de fournir des solutions de carburant fiables, soutenues par une qualité constante, un service professionnel et un engagement à vous permettre de voyager en toute sérénité et en toute confiance lors de chacun de vos déplacements.", image: img3},
    {text:"Nourrissez votre voyage avec qualité et confiance",subt:"Notre mission est d'allier un carburant de qualité et fiable à un service client exceptionnel, afin de créer une expérience fluide et fiable qui facilite vos déplacements quotidiens tout en maintenant les normes les plus élevées en matière de sécurité et de performance.", image: img4},
]

const Hero = () => {

    const [slideIndex, setSlideIndex] = useState(0)

    const nextSlide = () =>{
        if(slideIndex < heroData.length - 1){
            setSlideIndex((prevIndex) => prevIndex + 1)
        }else{
            setSlideIndex(0)
        }
    }

    useEffect(() => {
      const interval =  setInterval(() => {
            nextSlide();
        }, 5000)
        return () => clearInterval(interval)
    },[nextSlide])

  return (
    <section style={{backgroundImage:`url(${heroData[slideIndex].image})`, backgroundSize:'cover', backgroundPosition:'center'}} className='h-screen relative flex items-center px-36'>
            <div className='absolute inset-0 bg-gray-900 opacity-90'></div>
            <div className='z-10 grid gap-15'>
                <AnimatePresence mode='wait'>
                    <motion.p className='text-xl md:text-5xl max-w-3xl text-white font-black leading-tight'
                     key={heroData[slideIndex].text}
                     initial={{opacity:0,y:30}}
                     animate={{opacity:1,y:0}}
                     exit={{opacity:0,y:-30}}
                     transition={{duration:0.6}}
                     >
                        {heroData[slideIndex].text}
                    </motion.p>
                </AnimatePresence>

                {/* subtitle */}
                <AnimatePresence mode='wait'>
                    <motion.p className='text-xs md:text-sm text-gray-400 font-light max-w-250 md:max-w-3xl'
                     key={heroData[slideIndex].subt}
                     initial={{opacity:0,y:30}}
                     animate={{opacity:1,y:0}}
                     exit={{opacity:0,y:-30}}
                     transition={{duration:0.6}}
                     >
                        {heroData[slideIndex].subt}
                    </motion.p>
                </AnimatePresence>

                {/* <AnimatePresence mode='wait'>
                    <motion.div 
                    key={slideIndex}
                     initial={{opacity:0,y:30}}
                     animate={{opacity:1,y:0}}
                     exit={{opacity:0,y:-30}}
                     transition={{duration:0.6,delay:0.2}}
                    >
                            <a href="/" className='bg-white pl-6 pr-2 py-2 text-black inline-flex rounded-full space-x-2 mx-auto          items-center'>
                                <span className='font-semibold'>Explore Features</span>
                                <span className='bg-amber-600 p-3 rounded-full'><FaArrowRight /></span>
                            </a>
                    </motion.div>
                </AnimatePresence> */}

                    <div className='mt-6 flex gap-2'>
                        {heroData.map((data, index) => {
                            return <span 
                            key={index}
                            onClick={()=> setSlideIndex(index)}
                            className={`w-3 h-3 rounded-full cursor-pointer hover:bg-white ${index === slideIndex ? 'bg-amber-600' : 'bg-gray-400'}`}></span>
                        })}
                        
                    </div>
            </div>
    </section>
  )
}

export default Hero