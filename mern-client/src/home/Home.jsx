import React from 'react'
import Banner from '../components/Banner'
import FavoriteBooks from './BestSellerBooks'
import BestSellerBooks from './BestSellerBooks'
import PromoBanner from './PromoBanner'
import FavBook from './FavBook'
import OtherBooks from './OtherBooks'
import Review from './Review'
const Home = () => {
  return (
    <div className='min-h-screen'>
        <Banner></Banner>
        <BestSellerBooks></BestSellerBooks>
        <FavBook></FavBook>
        <PromoBanner></PromoBanner>
        <OtherBooks></OtherBooks>
        <Review></Review>
        {/* <FooterPart></FooterPart> */}
    </div>
  )
}

export default Home
