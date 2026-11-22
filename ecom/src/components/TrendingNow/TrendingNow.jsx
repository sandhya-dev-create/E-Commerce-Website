import React from 'react'
import products from '../../data/products'
import ProductCard from '../Products/ProductCard';

const TrendingNow = () => {
 const trendingProducts = products.filter(
  (product) => product.trending === true
 );

  return (
    <div className='max-w-[1400px] mx-auto px-6 py-12'>
            <h2 className='text-3xl font-semibold '>Trending Now</h2>
            <p>Most Popular Picks This Week</p>

            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10 '>
           {trendingProducts.map((product) => (
            <div key={product.id} className='group bg-white-500 border border-gray-200 rounded-xl gap-4 overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300 '>
              <ProductCard key={product.id} product={product} />
            </div>
           ))}
        </div>
    </div>
    
  )
}

export default TrendingNow