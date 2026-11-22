import React from 'react'
import { RxLightningBolt } from "react-icons/rx";

const Hero = () => {
  return (
    <div className='mt-20  px-6 md:px-10'>
      {/*badge */}
    <div className='flex items-center gap-2 px-6 py-1 rounded-full w-fit bg-[#E6E7F9] shadow-sm ml-12'>
        <RxLightningBolt className='text-[#6F72F2]'/>
        <p className='text-[#6F72F2]  font-medium'>New Season Collection</p>
    </div>

        {/* heading */}
        <h1 className=' text-6xl font-bold mx-20 mt-8'>Discover products 
            <br />
            <span className='text-[#6F72F2] '>you'll love</span>
        </h1>

        <p className='mx-20 text-2xl mt-8 mb-6 text-gray-500 text-lg'>Curated selection of premium products for modern living. Quality meets design</p>
       <div className='mx-20 '>
         <button className=' px-12 text-xl font-semibold rounded-lg py-3 bg-[#6F72F2] text-white mt-10'>Shop Now</button>
        <button className='px-10 text-lg font-semibold rounded-lg py-2 border-2 border-[#6F72F2] text-[#6F72F2] mx-10'>Explore Fashion</button>
       </div>
    </div>
  )
}

export default Hero