import React, { useState, useEffect, useContext } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../NavigationBar/CartContext";
import "./ItemCart.css";
import ArrowBackIosNewOutlinedIcon from "@mui/icons-material/ArrowBackIosNewOutlined";
import ArrowForwardIosOutlinedIcon from "@mui/icons-material/ArrowForwardIosOutlined";

const ItemCart = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxMessage, setMaxMessage] = useState("");

  const { addToCart } = useContext(CartContext); // ⬅️ use addToCart from context

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    }
    fetchProduct();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((q) => q - 1);
      setMaxMessage("");
    }
  };

  const handleIncrease = () => {
    if (quantity < 6) {
      setQuantity((q) => q + 1);
      setMaxMessage("");
    } else {
      setMaxMessage("Reached max quantity");
    }
  };

  const handleInputChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (isNaN(val) || val < 1) {
      setQuantity(1);
      setMaxMessage("");
    } else if (val > 6) {
      setQuantity(6);
      setMaxMessage("Reached max quantity");
    } else {
      setQuantity(val);
      setMaxMessage("");
    }
  };

  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % product.images.length);
  const handlePrev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + product.images.length) % product.images.length
    );

  // ⬅️ When clicking "ADD TO BAG"
  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        title: product.title,
        brand: product.brand,
        price: product.price,
        thumbnail: product.thumbnail || product.images[0],
      },
      quantity
    );
  };

  return (
    <div className="Main_cart_container">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Home</Link> /<Link to="/electronics"> Electronics</Link> /
        <Link to="/mobile-tablets"> Mobile & Smart Devices</Link> /{" "}
        <strong>{product.title}</strong>
      </div>
      <div className="item_cart">
        {/* Images */}
        <div className="pdp_image_container">
          <div className="pdp_full_image">
            <img
              src={product.images[activeIndex]}
              alt={product.title}
              width="80%"
              height="auto"
            />
          </div>
          <div className="pdp_image_scroller">
            <button className="left_button" onClick={handlePrev}>
              <ArrowBackIosNewOutlinedIcon className="left_icon" />
            </button>

            {product.images.map((img, idx) => (
              <div
                key={idx}
                className={`pdp_image_scroller_inner ${
                  idx === activeIndex ? "active" : ""
                }`}
                onClick={() => setActiveIndex(idx)}
              >
                <img src={img} alt={product.title} />
              </div>
            ))}

            <button className="right_button" onClick={handleNext}>
              <ArrowForwardIosOutlinedIcon className="right_icon" />
            </button>
          </div>
        </div>

        {/* Product details */}
        <div className="pdp_middle_container">
          <div className="pdp_brand">{product.brand}</div>
          <div className="pdp_title">{product.title}</div>
          <div className="pdp_item_price">
            <span className="pdp_price_label">Price:</span>
            <span className="pdp_price_value">${product.price}</span>
          </div>
          <div className="pdp_description">{product.description}</div>

          {/* Quantity */}
          <div className="quantity_container">
            <label htmlFor="quantity_input">Quantity</label>
            <div className="quantity_input">
              <button
                type="button"
                className="qty_btn"
                onClick={handleDecrease}
              >
                −
              </button>
              <input
                id="quantity_input"
                type="number"
                value={quantity}
                min="1"
                max="6"
                onChange={handleInputChange}
              />
              <button
                type="button"
                className="qty_btn"
                onClick={handleIncrease}
              >
                +
              </button>
            </div>
            {maxMessage && <p className="max_message">{maxMessage}</p>}
          </div>

          {/* Final price */}
          <div className="pdp_final_price">
            <span className="pdp_price_label">Total Price:</span>
            <span className="pdp_price_value">
              $
              {(product.price * quantity).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>

          <button className="add_to_cart_btn" onClick={handleAddToCart}>
            ADD TO BAG
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCart;
