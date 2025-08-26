
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // Extended Products with Reliable Images
  const featuredProducts = [
    {
      id: 1,
      name: "Smartphone X",
      price: 499,
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      desc: "A high-performance smartphone with stunning display and camera.",
      category: "Electronics",
      rating: 4.5,
    },
    {
      id: 2,
      name: "Laptop Pro",
      price: 899,
      img: "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_SL1500_.jpg",
      desc: "Powerful laptop for work and gaming with sleek design.",
      category: "Computers",
      rating: 4.7,
    },
    {
      id: 3,
      name: "Wireless Headphones",
      price: 199,
      img: "https://m.media-amazon.com/images/I/61D4Z3yKPAL._AC_SL1500_.jpg",
      desc: "Noise-cancelling headphones with deep bass and long battery life.",
      category: "Accessories",
      rating: 4.3,
    },
    {
      id: 4,
      name: "Smartwatch",
      price: 149,
      img: "https://img.freepik.com/premium-photo/closeup-smartwatch-displaying-health-metrics_1265500-83162.jpg?w=360",
      desc: "Stylish smartwatch with fitness tracking and notifications.",
      category: "Wearables",
      rating: 4.1,
    },
    {
      id: 5,
      name: "Bluetooth Speaker",
      price: 299,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsQMzXQZhYeN1rseXzICySvtVD_jzcWF2pgQ&s",
      desc: "Portable speaker with rich sound and waterproof build.",
      category: "Audio",
      rating: 4.6,
    },
   
    {
      id: 6,
      name: "Gaming Console",
      price: 399,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvalKZC1XySf7xiQWjK1hdu8onGRP3i1CiyQ&s",
      desc: "Next-gen gaming console with immersive graphics and speed.",
      category: "Gaming",
      rating: 4.8,
    },
    {
      id: 7,
      name: "DSLR Camera",
      price: 649,
      img: "https://images.pexels.com/photos/212372/pexels-photo-212372.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Professional DSLR with multiple lens options and high resolution.",
      category: "Photography",
      rating: 4.4,
    },
    {
      id: 8,
      name: "Tablet Plus",
      price: 299,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeyhETXKeCS1f5KCa7a05lSrAsKJuT55GRDw&s",
      desc: "Lightweight tablet with large display and powerful performance.",
      category: "Tablets",
      rating: 4.2,
    },
    {
      id: 9,
      name: "VR Headset",
      price: 349,
      img: "https://images.pexels.com/photos/3945673/pexels-photo-3945673.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Experience immersive virtual worlds with this VR headset.",
      category: "Gaming",
      rating: 4.5,
    },
    {
      id: 10,
      name: "Drone Pro",
      price: 799,
      img: "https://images.pexels.com/photos/4394222/pexels-photo-4394222.jpeg?auto=compress&cs=tinysrgb&w=800",
      desc: "Professional drone with 4K camera and GPS navigation.",
      category: "Gadgets",
      rating: 4.6,
    },
     {
    "id": 11,
    "name": "Portable Cooler",
    "price": 5499,
    "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7UzVRksqQDPFhObfon0p8R42IOfPgroZxlw&s",
    "desc": "Compact portable cooler for beverages and food, perfect for travel and outdoor use.",
    "category": "Home Appliances",
    "rating": 4.3
  },
  {
    "id": 12,
    "name": "Electric Chopper",
    "price": 1299,
    "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_tT2yLHbevE1UJmuePAJdBy12QMjgsxGrng&s",
    "desc": "Efficient electric stove for quick cooking, energy-saving and easy to clean.",
    "category": "Kitchen Appliances",
    "rating": 4.5
  },
];

  // Add to Cart
  const handleBuy = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart ✅`);
  };

  // View Product
  const handleView = (product) => {
    alert(`Viewing details of: ${product.name}`);
    navigate(`/products/${product.id}`, { state: { product } });
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", lineHeight: "1.6" }}>
      {/* Hero Section */}
      <section
        style={{
          background:
            "url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=80') no-repeat center/cover",
          color: "#fff",
          padding: "7rem 2rem",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem", fontWeight: "bold" }}>
          Welcome to My Product Store
        </h1>
        <p style={{ fontSize: "1.4rem", marginBottom: "2rem", color: "#f1f1f1" }}>
          Discover premium gadgets at unbeatable prices.
        </p>
        <Link
          to="/products"
          style={{
            padding: "1rem 2rem",
            backgroundColor: "#ff6f61",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            transition: "0.3s",
          }}
        >
          Browse Products
        </Link>
      </section>

      {/* Featured Products */}
      <section style={{ padding: "4rem 2rem", backgroundColor: "#f9f9f9" }}>
        <h2 style={{ textAlign: "center", fontSize: "2rem", marginBottom: "2rem" }}>
          Featured Products
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "2rem",
          }}
        >
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              style={{
                backgroundColor: "#fff",
                padding: "1rem",
                borderRadius: "10px",
                textAlign: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-5px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <img
                src={product.img}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
              <h3 style={{ marginTop: "1rem", fontSize: "1.2rem" }}>
                {product.name}
              </h3>
              <p style={{ fontWeight: "bold", color: "#ff6f61" }}>
                ${product.price}
              </p>
              <p style={{ fontSize: "0.9rem", color: "#555" }}>{product.desc}</p>
              <p style={{ fontSize: "0.85rem", color: "#777" }}>
                ⭐ {product.rating} | {product.category}
              </p>

              <div style={{ marginTop: "0.5rem" }}>
                <button
                  onClick={() => handleView(product)}
                  style={{
                    display: "inline-block",
                    padding: "0.5rem 1rem",
                    backgroundColor: "#333",
                    color: "#fff",
                    borderRadius: "5px",
                    fontSize: "0.9rem",
                    marginRight: "6px",
                    cursor: "pointer",
                  }}
                >
                  View
                </button>
                <button
                  onClick={() => handleBuy(product)}
                  style={{
                    padding: "0.5rem 1rem",
                    backgroundColor: "#ff6f61",
                    color: "#fff",
                    border: "none",
                    borderRadius: "5px",
                    fontSize: "0.9rem",
                    cursor: "pointer",
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <section
          style={{
            padding: "3rem 2rem",
            textAlign: "center",
            backgroundColor: "#e8f5e9",
          }}
        >
          <h2>🛒 Cart Summary</h2>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((item, index) => (
              <li key={index} style={{ marginBottom: "8px" }}>
                {item.name} - ${item.price}
              </li>
            ))}
          </ul>
          <p>
            <strong>Total Items:</strong> {cart.length}
          </p>
          <p>
            <strong>Total Price:</strong> $
            {cart.reduce((total, item) => total + item.price, 0)}
          </p>
          <button
            style={{
              padding: "0.7rem 1.5rem",
              backgroundColor: "#4caf50",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Checkout
          </button>
        </section>
      )}
    </div>
  );
};

export default Home;
