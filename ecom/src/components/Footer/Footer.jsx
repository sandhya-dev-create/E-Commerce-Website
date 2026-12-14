import React from 'react'
import logo from "../../assets/Navbar-img/logo.png"
import { LuTwitter } from "react-icons/lu";
import { FiGithub } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";


const Footer = () => {
  return (
    <footer className='border-t border-gray-200 bg-white mt-16'>
      <div className='max-w-[1400px] mx-auto px-6 py-12'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10'>
          <div className=' '>
            <div className='flex items-center mb-6'>
              <img src={logo} alt="" className='h-10 ' />
              <h3 className='font-bold text-2xl'>QuickKart</h3>
            </div>
            <p className='text-gray-500 font-semibold'>Curated products for modern living. Quality meets design in every item we offer.</p>
            {/* Social Icons */}
            <div className='flex gap-6 my-6'>
              <a href="#"><LuTwitter /></a>
              <a href="#"><FiGithub /></a>
              <a href="#"><FaLinkedinIn /></a></div>
          </div>

          <div className=''>
            <h4 className='mb-4 font-semibold'>Shops</h4>
            <ul className='text-gray-500'>
              <li><a href="">All Products</a></li>
              <li><a href="/Electronics">Electronics</a></li>
              <li><a href="/Fashion">Fashion</a></li>
              <li><a href="/Home">Home & Living</a></li>
            </ul>
          </div>
          <div className=''>
            <h4 className='mb-4 font-semibold'>Company</h4>
            <ul className='text-gray-500'>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className=''>
            <h4 className='mb-4 font-semibold'>Support</h4>
            <ul className='text-gray-500 '>
              <li><a href="">Help Center</a></li>
              <li><a href="">Return</a></li>
              <li><a href="">Shipping Info</a></li>
              <li><a href="">FAQ</a></li>
            </ul>
          </div>
        </div>
        <div className='flex items-center justify-between border-y border-gray-200 gap-4 py-8 '>
          {/* email logo */}
          <div className='flex items-center gap-3'>
            <div className='bg-indigo-50 rounded-full p-3'>
            <MdOutlineEmail size={20} className='text-[#6467F2]' />
             </div>
           <div> 
              <p className='font-semibold text-black/60'>Subscribe to our newsletter</p>
            <p className='text-gray-500 text-xs font-medium'>Get 10% off your first order</p>
          </div>
          </div>

          {/* paragraph */}
          <div className=''>
            
            <input type="email" placeholder='your@email.com' className='border px-6 py-2 rounded-xl border-gray-300 bg-gray-100' />
          <button className='border-rounded bg-[#6467F2]  text-white px-6 py-2 m-6 rounded-xl'>Subscribe</button>
          </div>
        </div>

        <div className=' border-gray-200 mt-4'>
          <p className='text-center py-4 text-gray-500 text-[13px] font-medium'>© 2024 Store.co — Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer