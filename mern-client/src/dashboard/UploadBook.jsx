import React, { useState } from 'react'
import { Select } from "flowbite-react";
import { Button, Checkbox, Label, TextInput, Textarea} from "flowbite-react";
import { useSearchParams } from 'react-router-dom';
const UploadBook = () => {
  const [price, setPrice] = useState(0);

  const bookCategories = ["Fiction","Classic", "Historical", "Legal Thriller", "Crime", "Business", "Marketing", "Economics", "Mystery", "Thriller", "Romance", "Contemporary", "Classic Fiction", "Literary Fiction", "Psychological", "Programming", "Computer Science", "Technical", "Accounting", "Business", "Finance", "Travel", "Religion", "Art and Design"] 

  const [selectedBookCategory, setselectedBookCategory] = useState(bookCategories[0]);

  const handleChangeSelectedValue = (event)=>{
    console.log(event.target.value);
    setselectedBookCategory(event.target.value);
  }
  // handle book submisssion
  const handleBookSubmit = (event)=>{
    event.preventDefault();
    const form = event.target;
    const title = form.title.value;
    const author = form.author.value;
    const coverImageUrl = form.coverImageUrl.value;
    const description = form.description.value;
    const bookPDFURL = form.bookPDFURL.value;
    const category = form.category.value;


    const bookobj = {
      title, author, genre:[category], price: price || 0,currency: "USD", description, coverImageUrl, bookPDFURL
    }
    console.log(bookobj)
  }
  return (
    <div className='px-4 my-12'>
      <h2 className='mb-8 text-3xl font-bold'>Upload A Book</h2>
      <form onSubmit = {handleBookSubmit} className="flex lg:w-[1100px] flex-col flex-wrap gap-4">
      <div className='flex gap-8'>
      <div className='lg:w-1/2'>
        <div className="mb-2 block">
          <Label htmlFor="title">Book Title</Label>
        </div>
        <TextInput id="title" placeholder="Book name" type = "text" required />
      </div>
      <div className='lg:w-1/2'>
        <div className="mb-2 block">
          <Label htmlFor="author">Author Name</Label>
        </div>
        <TextInput id="author" placeholder="Author name" type = "text" required />
      </div>
      </div>

      {/* 2nd row */}
      <div className='flex gap-8'>
      <div className='lg:w-1/2'>
        <div className="mb-2 block">
          <Label htmlFor="coverImageUrl">Book Image URL</Label>
        </div>
        <TextInput id="coverImageUrl" placeholder="Book Image URL" type = "text" required />
      </div>

      <div className='lg:w-1/2'>
      <div className='mb-2 block'>
        <label htmlFor="inputState" value="Book Category">Book Category</label>
      </div>

      <Select id='inputState' name ='category' className='w-full rounded' value={selectedBookCategory} onChange = {handleChangeSelectedValue}>
        {
          bookCategories.map((option)=> <option key={option} value = {option}>
            {option}
          </option>)
        }
      </Select>
      </div>
      </div>

      {
        // description
      }
      <div className="mb-2 block">
          <Label htmlFor="description">Book Description</Label>
        </div>
        <Textarea id="description" type="text" placeholder="Write your book description..." required rows={4} className='w-full' />

      {
        // book pdf link
      }
      <div>
        <div className='mb-2 block'>
          <label htmlFor="bookPDFURL" value= "Book PDF URL"></label>
        </div>
        <TextInput id='bookPDFURL' name = 'bookPDFURL' placeholder='book pdf url' required type='text'></TextInput>
      </div>

      <div className="lg:w-1/2">
      <Label htmlFor="price">Book Price</Label>
      <TextInput
        id="price"
        type="number"
        min="0"
        placeholder="Enter price (default 0)"
        value={price}
        onChange={(e) => setPrice(e.target.value === "" ? 0 : Number(e.target.value))}
      />
    </div>


      <Button
      type="submit"
      style={{ backgroundColor: "#2563eb", color: "white" }}
      className="mt-5"
>
  Upload Book
</Button>
    </form>
    </div>
  )
}

export default UploadBook
