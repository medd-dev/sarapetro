import React from 'react'
import { FaFacebook,FaInstagram } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className='bg-orange-300 text-black pt-10 px-6 md:px-20 transition-colors duration-300'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10'>
            {/* logo & desc */}
            <div>
                <h2 className='text-2xl font-bold text-orange-500 mb-4'>Sarapetroleum</h2>
                <p className='text-gray-700'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempora ipsam accusantium quo eligendi cumque quidem consequatur asperiores minima omnis, enim eveniet fuga ullam, libero aliquid.</p>
                <div className='flex gap-4 text-orange-500 mt-3 text-2xl'>
                    <FaFacebook />
                    <FaInstagram />
                    <FaSquareXTwitter />
                </div>
            </div>
            {/* Company links */}
            <div>
                <h3 className='text-lg font-semibold text-orange-500 mb-4'>Liens Entreprises</h3>
                <ul className='space-y-2 text-gray-700'>
                    <li><a href="/" className='hover:text-orange-500'>Acceuil</a></li>
                    <li><a href="/" className='hover:text-orange-500'>A Propos</a></li>
                    <li><a href="/" className='hover:text-orange-500'>Services</a></li>
                    <li><a href="/" className='hover:text-orange-500'>Contacts</a></li>
                </ul>
            </div>

            {/* Support links */}
            <div>
                <h3 className='text-lg font-semibold text-orange-500 mb-4'>Soutiens Entreprises</h3>
                <ul className='space-y-2 text-gray-700'>
                    <li>Aide Telephonique</li>
                    <li>Aide Securitaire</li>
                    <li>Questions Frequentes</li>
                    <li>Contact Direct</li>
                </ul>
            </div>
            {/* contact */}
            <div>
                <h3 className='text-lg font-semibold text-orange-500 mb-4'>Contacts</h3>
                <ul className='space-y-2 text-gray-700'>
                    <li>Email: support@sarapetroleum.ci</li>
                    <li>Telephone: +225 0707070707</li>
                    <li>Adresse: Z.I Yopougon, Abidjan</li>
                </ul>
            </div>
        </div>
        {/* Bottom line */}
        <div className='text-center text-sm text-gray-500 border-t mt-4 pt-4'>
            @copyright developed by semicolone | All right reserved
        </div>
    </footer>
  )
}

export default Footer