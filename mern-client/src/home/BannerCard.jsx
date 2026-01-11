import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cards';
import './BannerCard.css'

// import required modules
import { EffectCards } from 'swiper/modules';

// https://openlibrary.org/books/OL26657037M/Hunger
// https://openlibrary.org/books/OL674097M/The_C_programming_language
// https://openlibrary.org/books/OL27176636M/Accounting_made_simple
// https://openlibrary.org/books/OL17212967M/To_buy_a_bride
// https://openlibrary.org/books/OL7657619M/Nerve
// https://openlibrary.org/books/OL49817236M/The_Godfather
// https://openlibrary.org/books/OL7505153M/Whip_Hand
// https://openlibrary.org/books/OL51733609M/Orlando
// https://openlibrary.org/books/OL31913233M/The_coral_island
// https://openlibrary.org/books/OL51733780M/The_Old_Curiosity_Shop
const BannerCard = () => {
  return (
    <div className='banner'>
      <Swiper
        effect={'cards'}
        grabCursor={true}
        modules={[EffectCards]}
        className="mySwiper"
      >
        <SwiperSlide></SwiperSlide>
        <SwiperSlide></SwiperSlide>
        <SwiperSlide></SwiperSlide>
        <SwiperSlide></SwiperSlide>
        <SwiperSlide></SwiperSlide>
        <SwiperSlide></SwiperSlide>
        <SwiperSlide></SwiperSlide>
        <SwiperSlide></SwiperSlide>
        <SwiperSlide></SwiperSlide>
        <SwiperSlide></SwiperSlide>
      </Swiper>
    </div>
  )
}

export default BannerCard
