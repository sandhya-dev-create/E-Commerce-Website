import { react } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import FeaureBar from './components/FeatureBar/FeatureBar'
import FeatureBar from './components/FeatureBar/FeatureBar'
import Shopbycategory from './components/Shopbycategory/Shopbycategory'
import ShopPage from './components/pages/ShopPage';
import { Routes, Route } from "react-router-dom";
import TrendingNow from './components/TrendingNow/TrendingNow'
import FlashDeals from './FlashDeals/FlashDeals'
import Recommended from './components/Recommended/Recommended'
import Subscribe from './components/Subscribe/Subscribe'
import Footer from './components/Footer/Footer'

function Home(){
   return (
    <>
      <Hero />
      <FeatureBar />
      <Shopbycategory />
      <TrendingNow/>
      <FlashDeals/>
      <Recommended/>
      <Subscribe/>
      <Footer/>
    </>
  );
}


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/shop/:category"
          element={<ShopPage />}
        />
      </Routes>
    </>
  );
}
export default App