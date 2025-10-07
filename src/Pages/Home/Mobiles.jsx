import React, { useState, useEffect } from "react";
import "./Mobiles.css";
import axios from "axios";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

function Mobiles() {
  const [storeproducts, setStoreproducts] = useState([]);

  useEffect(() => {
    async function getProducts() {
      try {
        let res = await axios.get(
          "https://dummyjson.com/products/category/smartphones"
        );
        setStoreproducts(res.data.products);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    }
    getProducts();
  }, []);

  const MobileCard = ({ product }) => {
    return (
      <Card
        style={{
          width: "20rem",
          margin: "10px",
          borderRadius: "16px",
        }}
      >
        <Card.Img
          variant="top"
          src={product.thumbnail}
          alt={product.title}
          style={{ height: "auto", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title
            style={{
              fontSize: "1.2rem",
              fontWeight: "bold",
              color: "#D31E4B",
            }}
          >
            {product.title}
          </Card.Title>
          <Card.Text style={{ fontSize: "0.9rem" }}>
            {product.description}
          </Card.Text>
          <Card.Text>
            <strong>${product.price}</strong>
          </Card.Text>
        </Card.Body>
      </Card>
    );
  };

  return (
    <>
      <h3 style={{ color: "#D31e4b" }}>Smartphones</h3>
      <div className="mobile_items">
        {storeproducts.length > 0 ? (
          storeproducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <MobileCard product={product} />
            </Link>
          ))
        ) : (
          <p>Loading products...</p>
        )}
      </div>
    </>
  );
}

export default Mobiles;
