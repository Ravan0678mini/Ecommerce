import React, { useContext } from "react";
import { CartContext } from "../NavigationBar/CartContext";
import { Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import "./MiniCartPopup.css";

const MiniCartPopup = () => {
  const { cartItems, increaseQty, decreaseQty, removeFromCart } =
    useContext(CartContext);

  const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      <div className="mini_cart_wrapper"></div>
      <div className="mini_cart_popup">
        {/* Header */}
        <div className="mini_header_section">
          <h2 className="mini_cart_header">
            My Shopping Bag{" "}
            <span className="mini_cart_count">({cartItems.length})</span>
          </h2>
        </div>

        {/* Cart Items */}
        <div className="mini_cart_items">
          {cartItems.length === 0 ? (
            <div className="mini_empty_cart">
              <p>Your cart is empty</p>
              <Link to="/" className="mini_btn_continue">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="mini_cart_items_container">
              {cartItems.map((item) => (
                <div className="mini_cart_item" key={item.id}>
                  <div className="mini_divider_left_section">
                    <img
                      src={item.thumbnail}
                      alt={`Product image of ${item.title}`}
                      className="mini_item_image"
                    />

                    <div className="mini_item_info">
                      <span className="mini_item_brand">{item.brand}</span>
                      <span className="mini_item_title">{item.title}</span>

                      {/* Quantity Controls */}
                      <div className="mini_quantity_item_container">
                        <label
                          className="mini_quantity_label"
                          htmlFor={`mini_quantity_item_${item.id}`}
                        >
                          Quantity
                        </label>
                        <div className="mini_quantity_item_input">
                          <IconButton onClick={() => decreaseQty(item.id)}>
                            <RemoveIcon
                              className="mini_quantity_item_btn"
                              sx={{
                                fontSize: 22,
                                stroke: "ButtonFace",
                                height: "100%",
                              }}
                            />
                          </IconButton>

                          <input
                            id={`mini_quantity_item_${item.id}`}
                            type="number"
                            value={item.qty}
                            min="1"
                            max="6"
                            readOnly
                          />

                          <IconButton onClick={() => increaseQty(item.id)}>
                            <AddIcon
                              className="mini_quantity_item_btn"
                              sx={{
                                fontSize: 22,
                                stroke: "ButtonFace",
                                height: "100%",
                              }}
                              disableRipple
                            />
                          </IconButton>
                        </div>
                        <span className="mini_limited_text">
                          Limited Availability
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mini_divider_right_section">
                    <IconButton onClick={() => removeFromCart(item.id)}>
                      <DeleteOutlineIcon className="mini_remove_btn" />
                    </IconButton>
                    {/* Item Actions */}
                    <div className="mini_item_actions">
                      <div className="mini_item_subtotal">
                        <p>{currency.format(item.price * item.qty)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Order Summary */}
        {cartItems.length > 0 && (
          <div className="mini_order_summary">
            <div className="mini_summary_row">
              <span className="mini_subtotal_text">
                Subtotal ({cartItems.length} item
                {cartItems.length > 1 ? "s" : ""})
              </span>
              <strong>{currency.format(total)}</strong>
            </div>
          </div>
        )}

        {/* Proceed Button */}
        {cartItems.length > 0 && (
          <div className="mini_checkout_btn_wrapper">
            <button className="mini_checkout_btn">PROCEED TO CHECKOUT</button>
          </div>
        )}
      </div>
    </>
  );
};

export default MiniCartPopup;
