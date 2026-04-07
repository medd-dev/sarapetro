import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Counters from './components/Counters'
import {Route, Routes} from 'react-router-dom'
import Acceuil from './pages/Acceuil'
import Footer from './components/Footer'
import Propos from './pages/Propos'
import Contact from './pages/Contact'
import Service from './pages/Service'

const App = () => {
  return (
    <div>
      <Navbar />
      {/* <Hero />
      <Counters /> */}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Acceuil />} />
          <Route path='/propos' element={<Propos />} />
          <Route path='/service' element={<Service />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App