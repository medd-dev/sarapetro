import React from 'react'
import Hero from '../components/Hero'
import Counters from '../components/Counters'
import About from '../components/About'
import Services from '../components/Services'
import Banner from '../components/Banner'
import Security from '../components/Security'
import WhyUs from '../components/WhyUs'
import Projects from '../components/Projects'

const Acceuil = () => {
  return (
    <>
        <Hero />
        <Counters />
        <About />
        <Services />
        <Banner />
        <Security />
        <WhyUs />
        <Projects />
    </>
  )
}

export default Acceuil