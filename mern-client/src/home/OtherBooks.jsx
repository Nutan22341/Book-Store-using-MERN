import React from 'react'
import { useState,useEffect } from 'react';
import BookCards from '../components/BookCards';
const OtherBooks = () => {
  const [books, setBooks] = useState([]);
    useEffect(()=>{
        fetch("http://localhost:3000/all_book").then(res=> res.json()).then(data=> setBooks(data.data.slice(3,9)))
    }, [])
  return (
    <div>
      <BookCards books={books} headline = "Other Books"></BookCards>
    </div>
  )
}

export default OtherBooks
