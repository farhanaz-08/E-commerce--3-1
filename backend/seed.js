const mongoose = require("mongoose");
const fs = require("fs");
require("dotenv").config();

// Load product model (same as in index.js)
const Product = mongoose.model("Product", {
  id: Number,
  name: String,
  image: String,
  category: String,
  new_price: Number,
  old_price: Number,
  date: {
    type: Date,
    default: Date.now,
  },
  avilable: {
    type: Boolean,
    default: true,
  },
});

// Connect to MongoDB
mongoose
  .connect("mongodb+srv://farhanazruponty:star_light@cluster0.ziuh3dw.mongodb.net/ecommerce", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("Connected to MongoDB");

    // Read JSON file
    const data = fs.readFileSync("products.json", "utf-8");
    const products = JSON.parse(data);

    // Clear existing products if needed
    await Product.deleteMany({});

    // Insert products
    await Product.insertMany(products);
    console.log("Products inserted successfully.");

    mongoose.disconnect();
  })
  .catch((err) => {
    console.error("Error:", err);
  });
