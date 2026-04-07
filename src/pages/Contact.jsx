import React from 'react'
import { HiBuildingOffice2 } from "react-icons/hi2";
import { MdLocalPostOffice } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  return (
    <section className='bg-orange-100 pt-32'>
      
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.315370349654!2d-4.075690325256327!3d5.368779794610065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1c01cc190b8eb%3A0x9ad5503d14367a3e!2sSara%20Petroleum!5e0!3m2!1sen!2sci!4v1774974136967!5m2!1sen!2sci" width="100%" height="500" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        
        {/* Form section */}
        <div className=' bg-orange-100 flex flex-col md:flex-row justify-center px-4 py-20 gap-20'>
                
                <div className='fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none mb-10 size-140 rounded-full '></div>
                
                <div className='text-center md:text-left mt-12'>
                    <h1 className='font-medium text-3xl md:text-5xl/15 text-orange-600 max-md:mx-auto max-w-[400px] mt-4'>Prêts à vivre une expérience avec nous ?</h1>

                    <div className='space-y-2 mt-8 flex flex-col items-center md:items-start'>
                      <div className='flex items-center gap-1'>
                        <HiBuildingOffice2 className='text-xl'/>
                        <p>BP 445 Abidjan, Z.I Yopougon</p>
                      </div>
                      <div className='flex items-center gap-1'>
                        <MdLocalPostOffice className='text-xl'/>
                        <p><a href="mailto:">infos@sarapetroleum.ci</a></p>
                      </div>
                      <div className='flex items-center gap-1'>
                        <FaPhoneAlt className='text-xl'/>
                        <p>0707070707</p>
                      </div>
                      <div className='flex items-center gap-1'>
                        <FaWhatsapp className='text-xl'/>
                        <p><a href="/">whatsp.me/0707070707</a></p>
                      </div>
                    </div>
                    <p className='text-sm/6 text-gray-700 max-w-[345px] mt-4 mx-auto md:mx-0'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ab, neque!.</p> 
                </div>
                        
                <div className=' w-full max-w-lg max-md:mx-auto bg-orange-300 border border-white/10 rounded-xl p-8'>
                    <form className='space-y-6'>
                        <div>
                            <label className='block text-white text-sm mb-2'>Nom et prenom</label>
                            <input 
                                type="text" 
                                required
                                placeholder="Doumbia med" 
                                className='w-full bg-white border border-white/20 rounded-lg px-4 py-3 text-gray-700 placeholder:text-gray/40 placeholder:text-sm focus:outline-none focus:border-gray-600 transition'
                            />
                        </div>
            
                        <div>
                            <label className='block text-white text-sm mb-2'>Email</label>
                            <input 
                                type="email" 
                                required
                                placeholder="med@example.com" 
                                className='w-full bg-white border border-gray-700 rounded-lg px-4 py-3 text-gray-700 placeholder:text-gray/40 placeholder:text-sm focus:outline-none focus:border-gray-600 transition'
                            />
                        </div>
            
                        <div>
                            <label className='block text-white text-sm mb-2'>Message</label>
                            <textarea 
                                placeholder="écrivez votre message ici..." 
                                rows="4"
                                required
                                className='w-full bg-white border border-white/20 rounded-lg px-4 py-3 text-gray-700 placeholder:text-gray/40 placeholder:text-sm focus:outline-none focus:border-gray-600 transition resize-none'
                            ></textarea>
                        </div>
            
                        <div className='flex items-center justify-between'>
                            <p className='text-xs md:text-sm text-white/60 max-w-3xs'>
                                {/* By submitting, you agree to our <span className='text-white'>Terms</span> and <span className='text-white'>Privacy Policy</span>. */}
                            </p>
                            <button type="submit" className='bg-orange-600 hover:from-orange-700 text-white text-sm px-8 md:px-16 py-3 rounded-full transition duration-300 cursor-pointer'>
                                Envoyé
                            </button>
                        </div>
                    </form>
                </div>
            </div>

    </section>
  )
}

export default Contact