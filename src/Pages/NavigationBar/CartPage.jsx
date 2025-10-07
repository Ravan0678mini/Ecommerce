import React, { useContext, useState } from "react";
import { CartContext } from "../NavigationBar/CartContext";
import "./CartPage.css";
import { Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import Typography from "@mui/material/Typography";
import Checkbox from "@mui/material/Checkbox";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

const CartPage = () => {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    toggleSelectItem,
    toggleSelectAll,
  } = useContext(CartContext);
  const [promoCode, setPromoCode] = useState(""); // ⬅ track input
  const [discount, setDiscount] = useState(0); // ⬅ track discount
  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  const allSelected =
    cartItems.length > 0 && cartItems.every((item) => item.selected);
  const someSelected = cartItems.some((item) => item.selected) && !allSelected;
  const selectedItems = cartItems.filter((item) => item.selected);

  const selectedTotal = selectedItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );
  const selectedItemsCount = selectedItems.reduce(
    (count, item) => count + item.qty,
    0
  );
  // 👉 Handle promo apply
  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode === "SAVE10") {
      setDiscount(0.1); // 10% off
    } else {
      setDiscount(0);
      alert("Invalid Promo Code");
    }
  };
  const finalTotal = selectedTotal - selectedTotal * discount;
  return (
    <div className="Main_item_cart_container">
      {/* Breadcrumb */}
      <div className="breadcrumb_cart">
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            marginBottom: "20px",
            gap: "8px",
          }}
        >
          <IconButton sx={{ color: "#6B2369", padding: 0 }}>
            <ArrowBackIosNewIcon sx={{ fontSize: 13 }} />
          </IconButton>
          <Typography
            sx={{ fontSize: "13.5px", fontWeight: 500, color: "#6B2369" }}
          >
            Continue Shopping
          </Typography>
        </Link>
      </div>

      {/* Header */}
      <div>
        <h2 className="Header">
          My Shopping Bag{" "}
          <span
            style={{
              color: "gray",
              fontFamily: "Utopia, serif",
            }}
          >
            ({cartItems.length})
          </span>
        </h2>
      </div>

      <div className="cart-wrapper">
        {/* Cart Items Section */}
        <div className="cart-bag">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>
                Nothing to see? Sign in now to retrieve your cart, or start
                shopping!
              </p>
              <Link to="/" className="btn-continue">
                Start Shopping
              </Link>
            </div>
          ) : (
            <>
              {/* Select All */}
              <div className="select-all">
                <Checkbox
                  indeterminate={someSelected}
                  checked={allSelected}
                  disableRipple
                  onChange={(e) => toggleSelectAll(e.target.checked)}
                  inputProps={{
                    "aria-label": allSelected
                      ? "Deselect all items"
                      : "Select all items",
                  }}
                  sx={{
                    transform: "scale(0.9)",
                    padding: 0,
                    marginRight: "10px",
                    color: "Gray",
                    "&.Mui-checked": { color: "#d31e4b" },
                    "&.MuiCheckbox-indeterminate": { color: "gray" },
                  }}
                />
                <div className="select-all-text-container">
                  <span className="select-all-text">
                    {allSelected ? "iStudo" : "Select All"}
                  </span>
                  <span className="items-selected">
                    {selectedItems.length} of {cartItems.length} item(s)
                  </span>
                </div>
              </div>

              {/* Cart Items */}
              <div className="cart-items-container">
                {cartItems.map((item) => (
                  <div className="cart-item">
                    <div className="divider_left_section" key={item.id}>
                      {/* Item Selection */}
                      <input
                        type="checkbox"
                        className="item-checkbox"
                        checked={item.selected || false}
                        onChange={(e) =>
                          toggleSelectItem(item.id, e.target.checked)
                        }
                      />

                      <img
                        src={item.thumbnail}
                        alt={`Product image of ${item.title}`}
                        className="item-image"
                      />

                      <div className="item-info">
                        <span className="item_brand">{item.brand}</span>
                        <span className="item_title">{item.title}</span>
                        <span className="item_price">
                          {currency.format(item.price)}
                        </span>
                      </div>
                    </div>
                    <div className="divider" />
                    <div className="divider_right_section">
                      {/* Quantity Controls */}
                      <div className="Quantity_Item_container">
                        <label
                          className="Quantity_label"
                          htmlFor={`Quantity_Item_${item.id}`}
                        >
                          Quantity
                        </label>
                        <div className="Quantity_Item_input">
                          <IconButton
                            aria-label="decreaseQty"
                            onClick={() => decreaseQty(item.id)}
                          >
                            <RemoveIcon
                              className="Quantity_Item_btn"
                              sx={{
                                fontSize: 22,
                                stroke: "ButtonFace",
                                height: "100%",
                              }}
                            />
                          </IconButton>
                          <input
                            id={`Quantity_Item_${item.id}`}
                            type="number"
                            value={item.qty}
                            min="1"
                            max="6"
                            readOnly
                          />
                          <IconButton
                            aria-label="increaseQty"
                            onClick={() => increaseQty(item.id)}
                          >
                            <AddIcon
                              className="Quantity_Item_btn"
                              sx={{
                                fontSize: 22,
                                stroke: "ButtonFace",
                                height: "100%",
                              }}
                              disableRipple
                            />
                          </IconButton>
                        </div>
                        <span className="limited-text">
                          Limited Availability
                        </span>
                      </div>

                      {/* Item Actions */}
                      <div className="item-actions">
                        <div className="item-subtotal">
                          <span>Subtotal:</span>
                          <p>{currency.format(item.price * item.qty)}</p>
                        </div>
                      </div>
                      <IconButton aria-label="remove item">
                        <DeleteOutlineIcon
                          className="remove-btn"
                          onClick={() => removeFromCart(item.id)}
                        />
                      </IconButton>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Order Summary Section */}
        <section className="Total_summary_container">
          <h3>Order Summary</h3>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <span style={{ fontSize: "14px", fontWeight: "normal" }}>
              Subtotal ({selectedItemsCount} Item(s))
            </span>
            <div
              style={{
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              {currency.format(selectedTotal)}
            </div>
          </div>
          <form className="promo-form" onSubmit={handleApplyPromo}>
            <div className="promo-container">
              <input
                placeholder="Enter Promo Code"
                className="promo-input"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
              />
              <button
                type="submit"
                className="promo-button"
                disabled={!promoCode.trim()}
              >
                <span>APPLY</span>
              </button>
            </div>
          </form>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              margin: "10px 0px 0px 0px",
            }}
          >
            <span style={{ fontSize: "14px", fontWeight: "normal" }}>
              Total
            </span>
            <div
              style={{
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              {currency.format(selectedTotal)}
            </div>
          </div>
          <div>
            <hr
              style={{
                borderTop: "1px solid #c5c4c4ff",
                margin: "10px 0",
                width: "100%",
              }}
            />
            <div>
              <p
                style={{
                  fontSize: "20px",
                  fontWeight: "bold",
                  fontFamily: "Utopia, serif",
                }}
              >
                Amount Payable:{" "}
                <span style={{ fontSize: "17px" }}>
                  {currency.format(finalTotal)}
                </span>
              </p>
            </div>
            <hr
              style={{
                borderTop: "1px solid #c5c4c4ff",
                margin: "10px 0",
                width: "100%",
              }}
            />
          </div>
          <div>
            <button
              className="checkout-btn"
              disabled={selectedItems.length === 0}
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CartPage;
