

import React from "react";
import { useParams, Link } from "react-router-dom";

const products = [
  { id: 1, name: "Smartphone X", price: "$499", img: "https://m.media-amazon.com/images/I/71yzJoE7WlL._SX679_.jpg", desc: "A powerful smartphone with advanced features." },
  { id: 2, name: "Laptop Pro", price: "$899", img: "https://m.media-amazon.com/images/I/71mEsP6Dy-L._SX679_.jpg", desc: "High-performance laptop for work and gaming." },
  { id: 3, name: "Wireless Headphones", price: "$199", img: "https://m.media-amazon.com/images/I/61D4Z3yKPAL._SX679_.jpg", desc: "Noise-cancelling wireless headphones." },
  { id: 4, name: "Smartwatch", price: "$149", img: "https://m.media-amazon.com/images/I/61d3zPpGHnL._SX679_.jpg", desc: "Track your health and fitness with ease." },
  { id: 5, name: "Bluetooth Speaker", price: "$99", img: "https://m.media-amazon.com/images/I/71+JS1j4PLL._SX679_.jpg", desc: "Portable speaker with powerful sound." },
  { id: 6, name: "Gaming Console", price: "$399", img: "https://m.media-amazon.com/images/I/61uJ3ZLrJcL._SX679_.jpg", desc: "Next-gen gaming experience." },
  { id: 7, name: "DSLR Camera", price: "$649", img: "https://m.media-amazon.com/images/I/71Zt7HK+RPL._SX679_.jpg", desc: "Capture stunning photos with DSLR quality." },
  { id: 8, name: "Tablet Plus", price: "$299", img: "https://m.media-amazon.com/images/I/61NGnpjoRDL._SX679_.jpg", desc: "Lightweight tablet for work & play." },
];

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Product not found!</h2>;
  }

  return (
    <div style={{ padding: "2rem", textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <img src={product.img} alt={product.name} style={{ width: "300px", borderRadius: "10px" }} />
      <h1>{product.name}</h1>
      <p style={{ fontSize: "1.2rem", margin: "1rem 0" }}>{product.desc}</p>
      <h2 style={{ color: "#ff6f61" }}>{product.price}</h2>
      <Link
        to="/products"
        style={{
          display: "inline-block",
          marginTop: "1rem",
          padding: "0.8rem 1.5rem",
          backgroundColor: "#ff6f61",
          color: "#fff",
          textDecoration: "none",
          borderRadius: "5px",
        }}
      >
        Back to Products
      </Link>
    </div>
  );
};

export default ProductDetail;
