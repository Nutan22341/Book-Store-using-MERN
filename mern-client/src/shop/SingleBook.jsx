import React from "react";
import { useLoaderData } from "react-router-dom";

const SingleBook = () => {
  const book = useLoaderData();

  return (
    <div className="mt-28 px-4 lg:px-24">
      
      {/* Image */}
      <div className="flex justify-center mb-8">
        <img
          src={book.coverImageUrl}
          alt={book.title}
          className="w-72 rounded shadow"
        />
      </div>

      {/* Details */}
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">
          {book.title}
        </h1>

        <p className="text-gray-700 mb-2">
          <span className="font-semibold">Author:</span> {book.author}
        </p>

        <p className="text-gray-700 mb-2">
          <span className="font-semibold">Published:</span> {book.publishedYear}
        </p>

        <p className="text-gray-700 mb-2">
          <span className="font-semibold">Pages:</span> {book.pages}
        </p>

        <p className="text-gray-700 mb-4">
          <span className="font-semibold">Rating:</span> ⭐ {book.rating}
        </p>

        <p className="text-lg text-gray-800 mb-6">
          {book.description}
        </p>

        <p className="text-2xl font-bold text-green-600">
          ${book.price}
        </p>
      </div>
    </div>
  );
};

export default SingleBook;
