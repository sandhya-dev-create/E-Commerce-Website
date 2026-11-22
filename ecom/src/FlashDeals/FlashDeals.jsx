import React from 'react'
import products from '../data/products'
import ProductCard from '../components/Products/ProductCard'

const FlashDeals = () => {

const flashDeals = products.filter(
  (product) => product.flashDeals === true
)

  return (
    <div className='max-w-[1400px] mx-auto px-6 py-12'>
        <h2 className='text-3xl font-semibold '>Flash Deals</h2>
        <p>Limited time offers — grab them before they're gone</p>

        <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10' >
          {flashDeals.map((product) => (
          <div className='' key={product.id}>
            <ProductCard  product={product}/>
          </div>
          ))}
        </div>
      <div>

      </div>
    </div>
  )
}

export default FlashDeals