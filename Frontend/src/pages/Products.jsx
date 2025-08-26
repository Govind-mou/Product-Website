import React, { useState } from "react";

const Products = () => {
  const [products] = useState([
    { id: 1, name: "Smartphone X", price: 29999, image: "https://m.media-amazon.com/images/I/71yzJoE7WlL._SX679_.jpg" },
    { id: 3, name: "Wireless Headphones", price: 3999, image: "https://m.media-amazon.com/images/I/61u1VALn6JL._SX679_.jpg  " },
    { id: 4, name: "Smart Watch", price: 9999, image: "https://img.freepik.com/premium-photo/closeup-smartwatch-displaying-health-metrics_1265500-83162.jpg?w=360" },
    { id: 5, name: "Bluetooth Speaker", price: 1999, image: "https://m.media-amazon.com/images/I/71rXSVqET9L._SX679_.jpg" },
    { id: 6, name: "DSLR Camera", price: 45999, image: "https://images.pexels.com/photos/212372/pexels-photo-212372.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 7, name: "Tablet Pad", price: 24999, image: "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_SL1500_.jpg" },
    { id: 8, name: "Gaming Console", price: 39999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRpFfvrRxrqicwOe0jLFAsxCMG94Dd-d30Xg&s" },
    { id: 9, name: "Drone", price: 54999, image: "https://images.pexels.com/photos/4394222/pexels-photo-4394222.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 10, name: "Smart TV", price: 35999, image: "https://images.pexels.com/photos/1201996/pexels-photo-1201996.jpeg" },
    { id: 11, name: "Earbuds Pro", price: 2499, image: "https://bebird.com/cdn/shop/files/10_28e9b24b-7f4d-4f01-8ee9-90a708a5bf0b.jpg?v=1749119442&width=1080" },
    { id: 12, name: "Power Bank", price: 1499, image: "https://images.pexels.com/photos/19495448/pexels-photo-19495448/free-photo-of-a-hand-holding-a-power-bank.jpeg" },
    { id: 13, name: "Fitness Tracker", price: 3499, image: "https://sdmntpreastus2.oaiusercontent.com/files/00000000-52d4-61f6-86d9-67d585cc1e33/raw?se=2025-08-26T14%3A00%3A07Z&sp=r&sv=2024-08-04&sr=b&scid=5d24e6eb-8aa8-5117-9b3d-40495c5c9ec8&skoid=0b778285-7b0b-4cdc-ac3b-fb93e8c3686f&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-08-26T02%3A41%3A48Z&ske=2025-08-27T02%3A41%3A48Z&sks=b&skv=2024-08-04&sig=pJKokrquJEfC1OcMhRgNXwY1CaEMwImf6dBWFWMbYhI%3D" },
    { id: 14, name: "VR Headset", price: 15999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJDJIimA_jOf3TKXdcUTrEaZygQ2tIjOM0Hg&s" },
    { id: 15, name: "Projector", price: 17999, image: "https://www.shutterstock.com/image-photo/old-vintage-slide-projector-working-260nw-1083644420.jpg" },
    { id: 16, name: "Microwave Oven", price: 7999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGSaUFuR9vbsIy1fAFFI28H6QzahrwS3wnhA&s" },
    { id: 17, name: "Air Conditioner", price: 42999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-pPJjBj-XvleX6pFonYeRTuh-NywuYWAWIQ&s" },
    { id: 18, name: "Refrigerator", price: 31999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROYW-fWUKheiSipYbLfo56MmgbSSA72BIBqA&s" },
    { id: 19, name: "Washing Machine", price: 22999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB4HCtRuEDgIewHj1WVDBTzE5or9O9QLmFnQ&s" },
    { id: 20, name: "Coffee Maker", price: 4999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJEwy9NSEIMxRBOZyKgpoBitOD6HTnQcFNpg&s" },
    { id: 21, name: "Electric Kettle", price: 1999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5ixbS1gJCDSBi0RTgKTCp49FHHClpb3bTfQ&s" },
    { id: 22, name: "Toaster", price: 1599, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGWv2H_BvCpnti4bWwDaGnP-LqM_OPjNMU_g&s" },
    { id: 23, name: "Hair Dryer", price: 1299, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwM0ZimOzCO1frzeDjpt0c5b6WpdNPUZrqnw&s" },
    { id: 24, name: "Air Purifier", price: 11999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6NtZowGnL3qkoRNCavDQaIxLNrk9Ji5azsw&s" },
    { id: 25, name: "Ceiling Fan", price: 2499, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh_OeS5_HJes-oJpXoexFAFggxhAmpRTW0uQ&s" },
    { id: 26, name: "Electric Iron", price: 999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRs-tnR9sCPTarE73EXztzOiilh3ELz5A4Tw&s" },
    { id: 27, name: "Gaming Mouse", price: 1999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNHtcPBmfXgYUJettXY9pxcxuudSyYnvf2JA&s" },
    { id: 28, name: "Mechanical Keyboard", price: 4499, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEtL4oljID7H5MNhcSIj9-QyGeUcbQ38_YdQ&s" },
    { id: 29, name: "Monitor 24inch", price: 12999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa5P1dHxnlheGZNTez2iQNiwH_zPmA3Xfm0g&s" },
    { id: 30, name: "External Hard Drive", price: 5999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9uwBuFaAUJ4PEVln9nfAfDfgztcss_EQVTg&s" },
    { id: 31, name: "Smart Home Hub", price: 8999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAfCn-Zv31fqU7XQbP7DVS3UtZGnQ0aRviYQ&s" },
    { id: 32, name: "Portable Projector", price: 12999, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7kza4qqfSm9Hnps7cxbtb0r9AdDqW4w9HGw&s" },
    {
  "id": 2,
  "name": "Geyser",
  "price": 7999,
  "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVUmVQ4NpSn0gu88FjIL9cAPrlTs4p-_eYjA&s"
}

  ]);

  const [cart, setCart] = useState([]);

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (id) => setCart(cart.filter((item) => item.id !== id));
  const handleCheckout = () => {
    alert("Thank you for your purchase! ✅");
    setCart([]);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Our Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem"
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "1rem",
              textAlign: "center",
              boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease"
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px" }}
            />
            <h2 style={{ fontSize: "1.2rem", margin: "1rem 0" }}>{product.name}</h2>
            <p style={{ fontWeight: "bold", fontSize: "1.1rem", color: "#007bff" }}>₹{product.price}</p>
            <button
              style={{
                marginTop: "0.5rem",
                padding: "0.5rem 1.5rem",
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                transition: "background 0.3s"
              }}
              onMouseEnter={(e) => (e.target.style.background = "#0056b3")}
              onMouseLeave={(e) => (e.target.style.background = "#007bff")}
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "3rem" }}>
        <h2>🛒 Your Cart</h2>
        {cart.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <div>
            <ul>
              {cart.map((item) => (
                <li key={item.id} style={{ margin: "10px 0" }}>
                  {item.name} - ₹{item.price}{" "}
                  <button
                    style={{
                      marginLeft: "1rem",
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <h3>
              Total: ₹{cart.reduce((total, item) => total + item.price, 0)}
            </h3>
            <button
              style={{
                marginTop: "1rem",
                padding: "0.7rem 2rem",
                backgroundColor: "green",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
              onClick={handleCheckout}
            >
              Buy Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
