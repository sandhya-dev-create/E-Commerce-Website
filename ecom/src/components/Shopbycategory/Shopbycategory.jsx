import { Link } from "react-router-dom";
import React from "react";
import electronics from "../../assets/Shopbycategory/electronics.jpg" 
import home from "../../assets/Shopbycategory/home.jpg";
import sports from "../../assets/Shopbycategory/sports.jpg";
import beauty from "../../assets/Shopbycategory/beauty.jpg";
import books from "../../assets/Shopbycategory/books.jpg";
import fashion from '../../assets/Shopbycategory/fashion.jpg'

// icon
import { IoIosArrowRoundForward } from "react-icons/io";

const categories = [
  {
    id: 1,
    title: "Electronics",
    desc: "128 products",
    category : "electronics",
    bg: electronics,
  },
  {
    id: 2,
    title: "Fashion",
    desc: "256 products",
    category : "fashion",
    bg: fashion,
  },
  {
    id: 3,
    title: "Home & Living",
    desc: "184 products",
    category : "home",
    bg: home,
  },
  {
    id: 4,
    title: "Sports",
    desc: "97 products",
    category : "sports",
    bg: sports,
  },
  {
    id: 5,
    title: "Beauty",
    category : "beauty",
    desc: "143 products",
    bg: beauty,
  },
  {
    id: 6,
    title: "Books",
    desc: "89 products",
   category :"books",
    bg: books,
  },
];

const Shopbycategory = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="">
          <h2 className="text-3xl font-bold">Shop By Category</h2>
          <p className="text-gray-500">Browse our curated collections</p>
        </div>
        <button className="flex items-center gap-1 text-[#6F72F2] font-semibold text-sm">
          View All
          <IoIosArrowRoundForward className="font-semibold text-xl" />
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((category) => (
          <Link
            key={category.id} to={`/shop/${category.category}`}
            className="relative w-50 h-35 rounded-xl overflow-hidden"
          >
            {/* background image */}
            <img
              src={category.bg}
              alt={category.title}
              className="absolute w-full h-full object-cover"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

            {/* text */}
            <div className="absolute bottom-3 left-3 ">
              <p className="text-white font-semibold text-sm">
                {category.title}
              </p>
              <p className="text-gray-200 text-sm"> {category.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Shopbycategory;