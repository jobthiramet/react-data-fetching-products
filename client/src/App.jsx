import axios from "axios";
import "./App.css";
import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

function App() {
  const [productInfo, setProductInfo] = useState([]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get("http://localhost:4001/products");
      setProductInfo(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [productInfo]);

  const deleteProduct = async (id) => {
    try {
      const response = await axios.delete(
        `http://localhost:4001/products/${id}`,
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {productInfo.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onDelete={() => deleteProduct(product.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
