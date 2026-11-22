import React, { useEffect, useState } from 'react'
import logo from '../../assets/Navbar-img/logo.png'
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { MdOutlineAccountCircle } from "react-icons/md";
import { IoSearchSharp } from "react-icons/io5";

const Navbar = () => {

  const [theme, setTheme] = useState("light")
  const [activeSection, setActiveSection] = useState();
const [isWishlist, setIsWishlist] = useState(false)

  // dark mode toggle funtion 
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

// wishlist toggle
const toggleWishlist = () => {
  setIsWishlist(!isWishlist)
}


// active menu section function
const handleClick = (sectionId) => {
setActiveSection(sectionId);
}

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "shop", label: "Shop" },
    { id: "mens", label: "Men's Wear" },
    { id: "womens", label: "Women's Wear" },
    { id: "electronics", label: "Electronics" },
    { id: "contact", label: "Contact Us" },
  ];

  return (

    <div className='flex items-center  justify-between bg-[#E6E7F9]/60 dark:bg-black text-black dark:text-white px-10 py-3'>
      <div className='flex items-center'>
        <img src={logo} alt="" className='h-12 ' />
        <p className='text-3xl font-bold'>QuickKart</p>
      </div>
      {/* Search Bar */}
      <div className='relative'>
         <IoSearchSharp className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500' />
        <input type="text" className='border rounded-2xl w-72 h-8 pl-8' placeholder='Search' /> 
       
      </div>

      <div>
        <ul className='md:flex space-x-8'>
          {menuItems.map(item => (
            <li key={item.id} className={`cursor-pointer hover:text-[#F3A73E] ${activeSection === item.id ? "text-[#F3A73E]" : "text-black dark:text-white"}`}>
              <button onClick={() => handleClick(item.id)}>{item.label}</button>
            </li>
             
          ))}
        </ul>

      </div>
      {/* dark mode toggle */}
      <div className='flex gap-5 text-lg text-lg'>
        <div onClick={toggleTheme} className='bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-yellow-400 rounded-full p-1.5 shadow-md transition-all duration-300 hover-scale-110'>
          {theme === "light" ? <MdOutlineDarkMode /> : <MdOutlineLightMode />}
        </div>
        {/* wishlist */}
        <div onClick={toggleWishlist} className='bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 rounded-full p-1.5 shadow-md dark:text-yellow-400   hover-scale-110'>{isWishlist ?   <FaHeart className='text-red-600 ' /> :  <FaRegHeart />}
        
        </div>
        {/* cart */}
        <button className='bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 rounded-full p-1.5 shadow-md dark:text-yellow-400'><IoCartOutline /></button>
        {/* account */}
        <button className='bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 rounded-full p-1.5 shadow-md dark:text-yellow-400'>
          <MdOutlineAccountCircle />
        </button>
      </div>
    </div>
  )
}

export default Navbar