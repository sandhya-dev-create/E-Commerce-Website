import React from 'react'

const Subscribe = () => {
  return (
    <div className='h-60 w-[1350px] bg-[#F0F0FE] mx-auto rounded-xl flex flex-col items-center text-center justify-center'>
        <h3 className='text-3xl font-medium mb-4'>Stay in the Loop</h3>
        <p className='max-w-md text-lg text-gray-500 mb-4'>Subscribe to our newsletter and get 10% off your first order, plus early access to new arrivals.</p>
        <div className=''>
          <input type="email" placeholder='your@email.com' className='border border-gray-300 mx-4 rounded-xl py-2 bg-white px-4 h-[50px] sm:w-[285px] placeholder:text-gray-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition'/>
        <button className='bg-[#6467F2] px-8 py-2 rounded-xl text-white font-semibold text-lg h-[50px] '>Subscribe</button>
        </div>
    </div>
  )
}

export default Subscribe