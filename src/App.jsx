import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("http://localhost:3000/api/products");

        console.log("Status:", res.status);

        const data = await res.json();

        console.log("Products:", data);

        setProducts(data);
      } catch (err) {
        console.error(err);
      }
    }

    loadProducts();
  }, []);

  return (
    <div>
      <h1 className="title">Products</h1>

      <div className="container">
        {products.map((product) => (
          <div className="card" key={product._id}>
            <img
              src={`http://localhost:3000${product.image}`}
              alt={product.name}
            />

            <h2>{product.name}</h2>

            <h3>₹{product.price}</h3>

            <p>{product.description}</p>

            <button className="btn">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
