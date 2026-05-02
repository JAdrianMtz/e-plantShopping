import React, { useState, useEffect } from "react";
import "./CartItem.css";
import { useDispatch, useSelector } from "react-redux";
import { addItem, reduceItem, deleteItem } from "./CartSlice";

const CartItem = ({ hideCart }) => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const total_amount = cartItems.reduce((total, item) => total + item.cost * item.quantity, 0);

  const handleAddItem = (plantIndex) => {
    dispatch(addItem(plantIndex));
  };

  const handleReduceItem = (plantIndex) => {
    dispatch(reduceItem(plantIndex));
  };

  const handleDeleteItem = (plantIndex) => {
    dispatch(deleteItem(plantIndex));
  };

  return (
    <div className="pricing-app">
      <div className="display_box">
        <div className="header">
          <p className="preheading">
            <h3>Total Cart Amount</h3>
          </p>
        </div>
        <div>
          <h2 id="pre_fee_cost_display" className="price">
            ${total_amount}
          </h2>
          <div className="cart_container">
            {cartItems.map((plant) => (
              <div key={plant.id} className="cart_item">
                <div className="cart_item_img">
                  <img src={plant.image} alt={plant.name} />
                </div>
                <div className="cart_item_details">
                  <div className="cart_item_info">
                    <div className="cart_item_name">{plant.name}</div>
                    <div className="cart_item_cost">${plant.cost}</div>
                  </div>
                  <div className="cart_item_quantity">
                    <button
                      className="btn-quantity"
                      onClick={() => handleReduceItem(plant.id)}
                    >
                      &#8211;
                    </button>
                    <span className="quantity_value">{plant.quantity}</span>
                    <button
                      className="btn-quantity"
                      onClick={() => handleAddItem(plant.id)}
                    >
                      &#43;
                    </button>
                  </div>
                  <div className="cart_item_total">Total: ${plant.cost * plant.quantity}</div>
                  <button
                    className="btn-delete"
                    onClick={() => handleDeleteItem(plant.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="cart_actions">
          <button className="btn-checkout" onClick={() => alert('Coming Soon!')}>
            Checkout
          </button>
          <button className="continue_shopping_btn" onClick={() => hideCart()}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
