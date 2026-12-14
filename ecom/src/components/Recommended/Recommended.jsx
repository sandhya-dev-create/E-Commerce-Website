import React from 'react'
import ProductCard from '../Products/ProductCard'
import products from '../../data/products'

const Recommended = () => {
    const recommendedProducts = products.filter(
        (product) => product.recommended === true
    )

    return (
        <div className='max-w-[1400px] mx-auto px-6 py-12'>
              <h2 className='text-3xl font-semibold '>Recommended For You</h2>
            <p>You may also like these</p>
            <div className='grid grid:cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10'>
                {recommendedProducts.map((product) => (
                    <div className=''>
                        <ProductCard product={product} />
                    </div>

                ))}
            </div>
        </div>
    )
}

export default Recommended