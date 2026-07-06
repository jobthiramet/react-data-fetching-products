import axios from "axios";
import "./App.css";
import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

function App() {
  const [productInfo, setProductInfo] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const fetchProduct = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await axios.get("http://localhost:4001/products");
      setProductInfo(response.data.data);
    } catch (error) {
      console.error(error);
      setErrorMessage("Fetching Error...");
    } finally {
      setIsLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const response = await axios.delete(
        `http://localhost:4001/products/${id}`,
      );
      setProductInfo((prev) => prev.filter((product) => product.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {isLoading ? (
          <p>Loading...</p>
        ) : errorMessage ? (
          <p>Fetching Error...</p>
        ) : (
          productInfo.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={() => deleteProduct(product.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;
