import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");

  const getProducts = async () => {
    try {
      setStatus("loading");
      const res = await axios.get("http://localhost:4001/products");
      setProducts(res.data.data);
      setStatus("complete");
    } catch (error) {
      setStatus("failed");
    }
  };

  const handleDelete = async (productId) => {
    try {
      await axios.delete(`http://localhost:4001/products/${productId}`);
      setProducts((prev) => prev.filter((product) => product.id !== productId));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>

      {status === "loading" && <p>Loading...</p>}
      {status === "failed" && <p>Fetching Error...</p>}

      {status === "complete" && (
        <div className="product-list">
          {products.map((product) => {
            return (
              <div className="product" key={product.id}>
                <div className="product-preview">
                  <img
                    src={product.image}
                    alt={product.name}
                    width="350"
                    height="350"
                  />
                </div>
                <div className="product-detail">
                  <h1>Product name: {product.name}</h1>
                  <h2>Product price: {product.price} Baht</h2>
                  <p>Product description: {product.description}</p>
                </div>
                <button
                  className="delete-button"
                  onClick={() => handleDelete(product.id)}
                >
                  x
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;