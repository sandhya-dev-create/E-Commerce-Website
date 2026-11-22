import React, { useState } from "react";
import { useParams } from "react-router-dom";
import products from "../../data/products.js";
import { FaAngleUp, FaAngleDown, FaStar } from "react-icons/fa";
import ProductCard from "../Products/ProductCard.jsx";


const ratingOptions = [4, 3, 2, 1];

const ShopPage = () => {
  const { category } = useParams();
  const filterProducts = products.filter((product) => {
    return product.category === category;
  });
  console.log(filterProducts);

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(500);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [isRatingOpen, setIsRatingOpen] = useState(true);
  const [isBrandNameOpen, setIsBrandNameOpen] = useState(true);

  // rating filter
  const rating = [5, 4, 3, 2, 1];

  return (
    <div className="max-w-7xl mx-auto py-10">
      <h1 className="text-4xl font-bold">{category}</h1>
      <div className="grid lg:grid-cols-4 gap-8 mt-10">
        {/* Left Column */}
        <div className="lg:col-span-1">
          {/* Filter Header */}
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold ">Filters</h2>
            <button className="">Clear All</button>
          </div>
          <div>
            <h3 className="mb-5 mt-8 font-semibold">Category</h3>
            <div className="space-y-4 text-gray-500">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Electronics</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Fashion</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Home & Living</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Sports</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Beauty</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Books</span>
              </label>
            </div>

            {/* Price Range */}
            <div className="border-t border-gray-200 mt-8 pt-6">
              {/* Header */}
              <div className="flex justify-between items-center">
                <h3 className="font-medium">Price Range</h3>
                <button onClick={() => setIsPriceOpen(!isPriceOpen)}>
                  {isPriceOpen ? <FaAngleUp /> : <FaAngleDown />}
                </button>
              </div>

              {/* Slider */}
              {isPriceOpen && (
                <>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-indigo-500"
                  />

                  {/* Min / Max */}
                  <div className="flex">
                    {/* 0 */}
                    <input
                      type="number"
                      defaultValue="0"
                      className="w-full border border-gray-300 text-gray-500 rounded-xl px-3 py-2 outline-none "
                    />

                    <span className="text-gray-500 px-4 font-medium text-xl">
                      _
                    </span>

                    {/* 500 */}
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full border border-gray-300 text-gray-500 rounded-xl px-3 py-2 outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Rating */}

            <div className="border-t border-gray-200 mt-8 pt-6 font-medium">
              <div className="flex justify-between items-center">
                <h3 className="mb-2">Rating</h3>
                <button onClick={() => setIsRatingOpen(!isRatingOpen)}>
                  {isRatingOpen ? <FaAngleUp /> : <FaAngleDown />}
                </button>
              </div>
              {isRatingOpen && (
                <div className="space-y-2">
                  {ratingOptions.map((rating) => (
                    <div key={rating} className="flex items-enter gap-2">
                      <div className="flex items-center ">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <FaStar
                            key={star}
                            className={
                              star <= rating
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                      <span className="text-gray-500 whitespace-nowrap">
                        {" "}
                        &amp; up
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex justify-between items-center">
            <h3 className="mb-5 mt-8 font-semibold">Brand</h3>
            <button onClick={() => setIsBrandNameOpen(!isBrandNameOpen)}>
              {isPriceOpen ? <FaAngleUp /> : <FaAngleDown />}
            </button>
          </div>
          {isBrandNameOpen && (
            <div className="space-y-4 text-gray-500">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Nordia Light</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>ChargeX</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>UrbanStep</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>BrewCraft</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Heritage Co.</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>TechWear</span>
              </label>

                <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>ZenFit</span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>SoundElite</span>
              </label>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="lg:col-span-3">
          <p className="">Most Popular</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {filterProducts.map((product) => (
              <div
                
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <ProductCard key={product.id} product={product}   />
                
                
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
