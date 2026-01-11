import React, { useState, useEffect } from "react";
import { Card } from "flowbite-react";
import { Link } from "react-router-dom";

const Shop = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/all_book")
      .then(res => res.json())
      .then(data => setBooks(data.data));
  }, []);

  return (
    <div className="mt-28 px-4 lg:px-24">
      <h2 className="text-5xl font-bold text-center mb-10">
        All Books are here
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center">
        {books.map(book => (
          <div key={book._id} className="w-full flex justify-center">
            <Card
              className="max-w-[200px] flex flex-col justify-between hover:shadow-xl transition"
              imgAlt={book.title}
              imgSrc={book.coverImageUrl}
              imgClassName="h-[200px] object-cover"
            >
              {/* Card click */}
              <Link to={`/book/${book._id}`}>
                <h5 className="text-lg font-semibold text-gray-900 line-clamp-2 hover:underline">
                  {book.title}
                </h5>

                <p className="mt-2 text-sm text-gray-700 line-clamp-3">
                  {book.description}
                </p>
              </Link>

              {/* Button */}
              <Link
                to={`/book/${book._id}`}
                className="mt-4 block text-center bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 rounded-md"
              >
                Buy Now
              </Link>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
