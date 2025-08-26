// // const express = require('express');
// // const cors = require('cors');
// // const productRoutes = require('./routes/ProductRoutes');

// // const app = express();
// // const PORT = 5000;

// // app.use(cors());
// // app.use(express.json());

// // // Routes
// // app.use('/api/products', productRoutes);

// // app.listen(PORT, () => {
// //   console.log(`Server running on http://localhost:${PORT}`);
// // });


// // const express = require('express');
// // const cors = require('cors');
// // const productRoutes = require('./routes/ProductRoutes');

// // const app = express();
// // const PORT = 5000;

// // app.use(cors());
// // app.use(express.json());

// // app.use('/products', productRoutes);

// // app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));



// server.js
// import express from "express";
// import cors from "cors";

// const app = express();
// const PORT = 5000;

// app.use(cors());
// // app.use(express.static("public"));
// app.use(express.json());

// // Dummy product data
// const products = [
//   { id: 1, name: "Smartphone", price: 499 },
//   { id: 2, name: "Laptop Pro", price: 899 },
//   { id: 3, name: "Headphones", price: 199 },
//   { id: 4, name: "Smartwatch", price: 249 },
//   { id: 5, name: "Bluetooth Speaker", price: 1999 },
//   { id: 6, name: "DSLR Camera", price: 45999 },
//   { id: 7, name: "Tablet Pad", price: 24999 },
//   { id: 8, name: "Gaming Console", price: 39999 },
//   { id: 9, name: "Drone", price: 54999 },
//   { id: 10, name: "Smart TV", price: 35999 },
//   { id: 11, name: "Earbuds Pro", price: 2499 },
//   { id: 12, name: "Power Bank", price: 1499 },
//   { id: 13, name: "Fitness Tracker", price: 3499 },
//   { id: 14, name: "VR Headset", price: 15999 },
//   { id: 15, name: "Projector", price: 17999 },
//   { id: 16, name: "Microwave Oven", price: 7999 },
//   { id: 17, name: "Air Conditioner", price: 42999 },
//   { id: 18, name: "Refrigerator", price: 31999 },
//   { id: 19, name: "Washing Machine", price: 22999 },
//   { id: 20, name: "Coffee Maker", price: 4999 },
//   { id: 21, name: "Electric Kettle", price: 1999 },
//   { id: 22, name: "Toaster", price: 1599 },
//   { id: 23, name: "Hair Dryer", price: 1299 },
//   { id: 24, name: "Air Purifier", price: 11999 },
//   { id: 25, name: "Ceiling Fan", price: 2499 },
//   { id: 26, name: "Electric Iron", price: 999 },
//   { id: 27, name: "Gaming Mouse", price: 1999 },
//   { id: 28, name: "Mechanical Keyboard", price: 4499 },
//   { id: 29, name: "Monitor 24inch", price: 12999 },
//   { id: 30, name: "External Hard Drive", price: 5999 },
//   { id: 31, name: "Smart Home Hub", price: 8999 },
//   { id: 32, name: "Portable Projector", price: 12999 },
// ];

// // API endpoint
// app.get("/products", (req, res) => {
//   res.json(products);
// });

// // Run server
// app.listen(PORT, () => {
//   console.log(`✅ Server running on http://localhost:${PORT}`);
// });

// import express from "express";

// const app = express();
// const PORT = 5000;

// // your routes
// app.get("/", (req, res) => {
//   res.send("API is working!");
// });

// // create server instance
// const server = app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

// (optional) use server with socket.io or http
// import { Server } from "socket.io";
// const io = new Server(server);











































// server.js
const express = require("express");
const app = express();
const PORT = 5000;

const { getProducts, getProductById } = require("./controllers/productController");

app.get("/products", getProducts);
app.get("/products/:id", getProductById);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
