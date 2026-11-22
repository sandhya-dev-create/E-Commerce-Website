//Beauty
import eyeshadow from "../assets/products/Beauty/eyeshadow.jpg"
import foundation from "../assets/products/Beauty/foundation.jpg"
import lipstick from "../assets/products/Beauty/lipstick.jpg"
import makeupbrush from "../assets/products/Beauty/makeupbrush.jpg" 
import maskara from "../assets/products/Beauty/maskara.jpg"

// Books
import bookOne from "../assets/products/Books/bookOne.jpg"
import bookTwo from "../assets/products/Books/bookTwo.jpg"
import bookThree from "../assets/products/Books/bookThree.jpg"
import bookFour from "../assets/products/Books/bookFour.jpg"

// Electronics
import headphone from "../assets/products/Electronics/headphone.jpg"
import smartwatch from '../assets/products/Electronics/smartwatch.jpg'
import smartphone from '../assets/products/Electronics/smartphone.jpg'

//fashion 
import denim from '../assets/products/Fashion/denim.jpg'
import jacket from '../assets/products/Fashion/jacket.png'
import sneakers from '../assets/products/Fashion/sneakers.png'
import sunglasses from '../assets/products/Fashion/sunglasses.png'
import tshirt from '../assets/products/Fashion/tshirt.jpg'

// Home & Living
import clock from "../assets/products/Home&Living/clock.jpg"
import jar from "../assets/products/Home&Living/jar.jpg"
import lamp from "../assets/products/Home&Living/lamp.jpg"
import mirror from "../assets/products/Home&Living/mirror.jpg"
import mug from "../assets/products/Home&Living/mug.jpg"
import planter from "../assets/products/Home&Living/planter.jpg"

// Sports
import badminton from "../assets/products/Sports/badminton.jpg"
import football from "../assets/products/Sports/football.jpg"
import tennisball from "../assets/products/Sports/tennisball.jpg"
import tennisbat from "../assets/products/Sports/tennisbat.jpg"
import FlashDeals from "../FlashDeals/FlashDeals"

 const products = [

// Beauty
{
  id: 1,
  name: "Matte Lipstick",
  category: "beauty",
  price: 599,
  originalPrice: 899,
  rating: 4.6,
  reviews: 620,
  discount: "33%",
  brand: "Glamora",
  badge: "Best Seller",
  image: lipstick,
  recommended : true
},
{
  id: 2,
  name: "Liquid Foundation",
  category: "beauty",
  price: 899,
  originalPrice: 1299,
  rating: 4.5,
  reviews: 450,
  discount: "31%",
  brand: "PureGlow",
  badge: "Trending",
  trending : true,
  image: foundation
},
{
  id: 3,
  name: "Shimmer Eyeshadow Palette",
  category: "beauty",
  price: 1199,
  originalPrice: 1699,
  rating: 4.7,
  reviews: 385,
  discount: "29%",
  brand: "ColorMuse",
  badge: "New Arrival",
  image: eyeshadow
},
{
  id: 4,
  name: "Professional Makeup Brush Set",
  category: "beauty",
  price: 999,
  originalPrice: 1499,
  rating: 4.8,
  reviews: 290,
  discount: "33%",
  brand: "BeautyBlend",
  badge: "Popular",
  image: makeupbrush
},

{
  id: 5,
  name: "Volume Boost Mascara",
  category: "beauty",
  price: 749,
  originalPrice: 1099,
  rating: 4.6,
  reviews: 510,
  discount: "32%",
  brand: "LashGlow",
  badge: "Hot Deal",
  image: maskara
},

// Books 
{
  id: 6,
  name: "The Silent Journey",
  category: "books",
  price: 499,
  originalPrice: 699,
  rating: 4.7,
  reviews: 820,
  discount: "29%",
  brand: "BookVerse",
  badge: "Best Seller",
  image: bookOne
},

{
  id: 7,
  name: "Mastering JavaScript",
  category: "books",
  price: 799,
  originalPrice: 1099,
  rating: 4.8,
  reviews: 540,
  discount:"27%",
  brand: "CodePress",
  badge: "Trending",
  trending : true,
  image: bookTwo
},
{
  id: 8,
  name: "The Art of Success",
  category: "books",
  price: 599,
  originalPrice: 899,
  rating: 4.6,
  reviews: 410,
  discount: "33%",
  brand: "MindSpark",
  badge: "Popular",
  image: bookThree
},
{
  id: 9,
  name: "Mystery of the Lost Island",
  category: "books",
  price: 699,
  originalPrice: 999,
  rating: 4.9,
  reviews: 680,
  discount: "30%",
  brand: "StoryHouse",
  badge: "Editor's Choice",
  image: bookFour
}, 


// Electronics

  {
    id: 10,
    name: "Noise-Cancelling Headphones",
    category: "electronics",
    price: 179,
    originalPrice : 229,
    rating: 4.5,
    reviews : 445,
    discount : "22%",
    brand: "SoundElite",
    badge : "Top Rated",
    image: headphone
  },

  {
    id: 11,
    name: "Smart Watch",
    category: "electronics",
    price: 200,
    originalPrice : 249,
    rating: 4,
    reviews : 300,
    discount : "17%",
    rating: 4,
    brand: "Tech Wear",
    image: smartwatch, 
    recommended : true
  },
{
id : 12,
name: "Smartphone",
    category: "electronics",
    price: 30000,
    originalPrice : 40000,
    rating: 4,
    reviews : 445,
    discount : "22%",
    brand: "ChargeX",
    badge : "Flash Deals",
    flashDeals : true,
    image: smartphone
   
},
// fashion
{
    id: 13,
    name: "Classic Cotton T-Shirt",
    category: "fashion",
    price: 799,
    originalPrice: 1199,
    rating: 4.3,
    reviews: 210,
    discount: "33%",
    brand: "UrbanWear",
    badge: "Best Seller",
    image: tshirt
  },

  {
    id: 14,
    name: "Slim Fit Denim Jeans",
    category: "fashion",
    price: 1499,
    originalPrice: 1999,
    rating: 4.4,
    reviews: 320,
    discount: "25%",
    brand: "DenimCo",
    image: denim
  },

  {
    id: 15,
    name: "Casual Sneakers",
    category: "fashion",
    price: 2499,
    originalPrice: 3299,
    rating: 4.5,
    reviews: 410,
    discount: "24%",
    brand: "StreetWalk",
    badge: "Top Rated",
    flashDeals : true,
    image: sneakers
  },

  {
    id: 16,
    name: "Men's Denim Jacket",
    category: "fashion",
    price: 3499,
    originalPrice: 4999,
    rating: 4.6,
    reviews: 150,
    discount: "30%",
    brand: "NorthStyle",
    image: jacket,
    recommended : true
  },

  {
    id: 17,
    name: "Stylish Sunglasses",
    category: "fashion",
    price: 999,
    originalPrice: 1499,
    rating: 4.2,
    reviews: 280,
    discount:"33%",
    brand: "SunEdge",
    badge: "Trending",
    trending : true,
    image: sunglasses
  }, 

  // Home & Living
  {
  id: 18,
  name: "Modern Wall Clock",
  category: "home",
  price: 899,
  originalPrice: 1299,
  rating: 4.4,
  reviews: 210,
  discount: "31%",
  brand: "TimeCraft",
  badge: "Best Seller",
  image: clock
},
{
  id: 19,
  name: "Glass Storage Jar",
  category: "home",
  price: 499,
  originalPrice: 799,
  rating: 4.3,
  reviews: 165,
  discount: "-38",
  brand: "KitchenEase",
  badge: "Popular",
  image: jar
},
{
  id: 20,
  name: "Designer Table Lamp",
  category: "home",
  price: 1499,
  originalPrice: 2199,
  rating: 4.6,
  reviews: 325,
  discount:"32%",
  brand: "GlowNest",
  badge: "Trending",
  flashDeals : true,
  trending : true,
  image: lamp
},
{
  id: 21,
  name: "Decorative Wall Mirror",
  category: "home",
  price: 1999,
  originalPrice: 2799,
  rating: 4.5,
  reviews: 198,
  discount: "29%",
  brand: "Reflecto",
  badge: "Premium",
  image: mirror
},
{
  id: 22,
  name: "Ceramic Coffee Mug",
  category: "home",
  price: 399,
  originalPrice: 599,
  rating: 4.7,
  reviews: 410,
  discount: "33%",
  brand: "MugLife",
  badge: "Hot Deal",
  image: mug
},
{
  id: 23,
  name: "Indoor Decorative Planter",
  category: "home",
  price: 699,
  originalPrice: 999,
  rating: 4.5,
  reviews: 245,
  discount: "30%",
  brand: "GreenAura",
  badge: "New Arrival",
  image: planter
}, 
{
  id: 24,
  name: "Professional Badminton Racket",
  category: "sports",
  price: 1499,
  originalPrice: 2199,
  rating: 4.6,
  reviews: 340,
  discount: "32%",
  brand: "SmashPro",
  badge: "Best Seller",
  image: badminton
},
{
  id: 25,
  name: "Training Football",
  category: "sports",
  price: 999,
  originalPrice: 1499,
  rating: 4.5,
  reviews: 410,
  discount: "33%",
  brand: "KickStar",
  badge: "Popular",
  image: football
},
{
  id: 26,
  name: "Premium Tennis Ball Set",
  category: "sports",
  price: 499,
  originalPrice: 699,
  rating: 4.7,
  reviews: 285,
  discount: "29%",
  brand: "AcePlay",
  badge: "Hot Deal",
  image: tennisball,
  recommended : true
},
{
  id: 27,
  name: "Carbon Fiber Tennis Racket",
  category: "sports",
  price: 2499,
  originalPrice: 3499,
  rating: 4.8,
  reviews: 195,
  discount: "29%",
  brand: "ProAce",
  badge: "Premium",
  flashDeals : true,
  image: tennisbat
},


]
export default products;