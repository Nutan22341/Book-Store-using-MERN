import React, { useState,useEffect } from 'react'
import BookCards from '../components/BookCards';

const BestSellerBooks = () => {
    const [books, setBooks] = useState([]);
    useEffect(()=>{
        fetch("http://localhost:3000/all_book").then(res=> res.json()).then(data=> setBooks(data.data))
    }, [])
  return (
    <div>
      <BookCards books={books} headline = "Best Seller Books"></BookCards>
    </div>
  )
}

export default BestSellerBooks
