import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from "react-router-dom";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './BookCards.css';

// import required modules
import { Pagination } from 'swiper/modules';
import { FaCartShopping } from 'react-icons/fa6'
const getRandomPrice = () => {
    return (Math.random() * (20 - 10) + 10).toFixed(2);
    };
const BookCards = ({headline, books}) => {
    console.log(books)
    const price = getRandomPrice();

  return (
    <div className='my-16 px-4 lg:px-24'>
      <h2 className='text-5xl text-center font-bold text-black my-5'>{headline}</h2>
      {
        // cards
      }
      <div className='mt-12'></div>
      <div className='bookcard'>
        <Swiper
        slidesPerView={1}
        spaceBetween={10}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 50,
          },
        }}
        modules={[Pagination]}
        className="mySwiper w-full h-full"
      >
        {
        books ?.slice(0,10).map(book => <SwiperSlide key = {book._id}>
            <Link to = {`/book/${book._id}`}>
            <div className='relative'>
                <img src={book.coverImageUrl} alt="" />
                <div className=' absolute top-3 right-3 bg-blue-600 hover:bg-black p-2 rounded'>
                    <FaCartShopping className='w-4 h-4 text-white'/>
                </div>
            </div>
            <div className='bg-white'>
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <div>
                    <div>
                        <p className='text-green-600 font-bold'>
                            ${book.price} 
                        </p>
                    </div>
                </div>
            </div>
            </Link>
            </SwiperSlide>)
        }
      </Swiper>
      </div>
    </div>
  )
}

export default BookCards
