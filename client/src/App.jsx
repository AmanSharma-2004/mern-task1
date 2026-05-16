import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="container">
      <h1>Products</h1>

      {products.map((product) => (
        <ProductCard
          key={product._id}
          name={product.name}
          price={product.price}
        />
      ))}
    </div>
  );
}

export default App;