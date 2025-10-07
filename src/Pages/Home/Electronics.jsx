import React from "react";
import { electronicsProducts } from "../../../public/data/Electronics";
import Card from "react-bootstrap/Card";

const Electronics = () => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "32px",
        padding: "32px 16px",
        background: "#f8f9fa",
        minHeight: "100vh",
      }}
    >
      {electronicsProducts.map((product) => (
        <Card
          key={product.id}
          style={{
            border: "none",
            borderRadius: "18px",
            boxShadow: "0 4px 24px 0 rgba(0,0,0,0.08)",
            overflow: "hidden",
            background: "#fff",
            transition: "transform 0.2s, box-shadow 0.2s",
            cursor: "pointer",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-6px) scale(1.03)";
            e.currentTarget.style.boxShadow = "0 8px 32px 0 rgba(0,0,0,0.14)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "";
            e.currentTarget.style.boxShadow = "0 4px 24px 0 rgba(0,0,0,0.08)";
          }}
        >
          <div
            style={{
              width: "100%",
              height: "200px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <img
              src={product.image || product.thumbnail}
              alt={product.name || product.title}
              style={{
                maxWidth: "100%",
                maxHeight: "90%",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
          <Card.Body style={{ padding: "18px 16px 14px" }}>
            <Card.Title
              style={{
                fontSize: "1.15rem",
                fontWeight: 700,
                color: "#D31E4B",
                marginBottom: "6px",
                minHeight: "48px",
                lineHeight: 1.2,
              }}
            >
              {product.name || product.title}
            </Card.Title>
            <Card.Text
              style={{ fontSize: "0.97rem", color: "#444", minHeight: "40px" }}
            >
              {product.description}
            </Card.Text>
            <Card.Text
              style={{ fontWeight: 600, fontSize: "1.08rem", color: "#222" }}
            >
              <span>${product.price}</span>
              {product.discount && (
                <span
                  style={{ color: "#888", fontSize: "0.95em", marginLeft: 8 }}
                >
                  ({product.discount}% off)
                </span>
              )}
            </Card.Text>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default Electronics;
