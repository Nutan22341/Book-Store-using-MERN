const express = require('express')
const app = express()
const port = 3000
const cors = require("cors");
app.use(cors());
app.use(express.json()) 
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://mern-book-store:ql14l8rtAzHiIObH@cluster0.xkjkdn8.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
let bookCollections;
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    bookCollections = client.db("BookInventory").collection("books");


    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


// ql14l8rtAzHiIObH
app.get('/', (req, res) => {
  res.send('Hello World!')
})


app.post('/upload_book',async(req,res)=>{
    const data = req.body
    const result = await bookCollections.insertOne(data)
    res.send(result)
})

app.get('/all_book', async(req,res)=>{
    try {
    const books = await bookCollections.find({}).toArray();

    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch books"
    });
  }
})


const { ObjectId } = require('mongodb');

app.delete('/delete_book/:id', async (req, res) => {
  try {
    const id = req.params.id;

    const query = ObjectId.isValid(id)
      ? { _id: new ObjectId(id) }
      : { _id: id };

    const result = await bookCollections.deleteOne(query);

    console.log("Delete query:", query);
    console.log("Delete result:", result);

    if (result.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    res.json({
      success: true,
      message: "Book deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ success: false });
  }
});

app.patch('/update_book/:id', async(req,res)=>{
    try{
        const id = req.params.id;
        const update = req.body;
        const filter = ObjectId.isValid(id)
        ? { _id: new ObjectId(id) }
        : { _id: id };
        const options = {upsert:true}

        const update_doc = {
            $set:{
                ...update
            }
        }

        const result = await bookCollections.updateOne(filter,update_doc)
        res.send(result)
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"book is not updated yet"
        })
    }
});


// GET books by genre
app.get("/all_book/genre/:category", async (req, res) => {
  try {
    const { category } = req.params;

    const books = await bookCollections.find({
      genre: { $regex: new RegExp(`^${category}$`, "i") }
    }).toArray();

    if (books.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No books found for this category"
      });
    }

    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
});

// to get single book data
app.get("/book/:id", async(req,res)=>{
  const id = req.params.id;
  const filter = {_id:new ObjectId(id)}
  const result = await bookCollections.findOne(filter);
  res.send(result)
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
