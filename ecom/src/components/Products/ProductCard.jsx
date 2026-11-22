import React from 'react'
import products from '../../data/products'

const ProductCard = ({product}) => {
  return (
    <div>
      <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                  />
                  <p className="absolute top-4 left-4 text-white bg-red-600 rounded-xl px-2 font-medium">
                    {product.discount}
                  </p>
                  <p className="absolute top-4 right-4 text-white bg-indigo-500 rounded-xl px-3 font-medium">
                    {product.badge}
                  </p>
                </div>
                <p className="m-3 text-gray-500 text-sm">{product.brand}</p>
                <h2 className="m-2 text-gray-600 font-medium text-lg">
                  {product.name}
                </h2>
                <p>{product.rating}</p>
                <p className="m-3 font-semibold text-xl">${product.price}</p>
              </div>
    </div>
  )
}

export default ProductCard