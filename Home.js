import React, { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    API.get("/products").then((res) => setProducts(res.data));
  }, []);

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (product) =>
    setCart(cart.filter((item) => item._id !== product._id));

  return (
    <div style={{ padding: "20px" }}>
      <h2>Grocery Items</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((p) => (
          <ProductCard key={p._id} product={p} addToCart={addToCart} />
        ))}
      </div>

      <hr />
      <h2>My Cart</h2>
      {cart.map((item, index) => (
        <div key={index}>{item.name} - ₹{item.price}</div>
      ))}
    </div>
  );
}
