import React, { useState } from "react";
import "./ProductList.css";
import CartItem from "./CartItem";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

const ProductList = ({ hideDisplay }) => {
  const [showCart, setShowCart] = useState(false);
  const plantsItems = useSelector((state) => state.cart.plants);
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const handleAddToCart = (plant) => {
    if (cartItems.some((item) => item.id === plant.id)) {
      return;
    }
    dispatch(addToCart({ plant }));
  };

  const navigateToLandingPage = () => {
    // Navigate to the landing page 
    setShowCart(false);
    hideDisplay();
  };

  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <navbar className="navbar_event_conference">
        <div className="navbar_left">
          <div className="company_logo">
            <a href="#" onClick={() => navigateToLandingPage()} style={{textDecoration:'none', color: 'inherit'}}>
              Paradise Nursery
            </a>
          </div>
        </div>
        <div className="navbar_center">
            <a href="#" onClick={() => setShowCart(false)} className="nav_link">
              Plants
            </a>
        </div>
        <div className="navbar_right">
          <button
            className="cart_button"
            onClick={() => setShowCart(true)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="35px" height="35px">
              <path d="M0 0h24v24H0V0z" fill="none"/>
              <path d="M15.55 13c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.37-.66-.11-1.48-.87-1.48H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7l1.1-2h7.45zM6.16 5h12.15l-2.76 5H8.53L6.16 5zM7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
            <span className="cart_quantity_badge">{totalCartItems}</span>
          </button>
        </div>
      </navbar>
      <div className="main_container">
        {!showCart ? (
          <div className="items-information">
            {plantsItems.map((category, index) => (
              <div key={index} className="venue_container category_container">
                <div className="text">
                  <h2>{category.category}</h2>
                </div>
                <div className="venue_selection">
                  {category.plants.map((plant, plantIndex) => (
                    <div key={plant.id} className="venue_main">
                      <div className="text">{plant.name}</div>
                      <div className="img">
                        <img src={plant.image} alt={plant.name} />
                      </div>
                      <div>${plant.cost}</div>
                      <p>{plant.description}</p>
                      {cartItems.some((item) => item.name === plant.name) ? (
                        <button className="btn-success btn-disabled">
                          Added to Cart
                        </button>
                      ) : (
                        <button className="btn-success" onClick={() => handleAddToCart(plant)}>
                          Add to Cart
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {/* <div className="venue_container container_main">
              <div className="text">
                <h1>Venue Room Selection</h1>
              </div>

              <div className="venue_selection">
                {venueItems.map((item, index) => (
                  <div className="venue_main" key={index}>
                    <div className="img">
                      <img src={item.img} alt={item.name} />
                    </div>
                    <div className="text">{item.name}</div>
                    <div>${item.cost}</div>
                    <div className="button_container">
                      {venueItems[index].name ===
                      "Auditorium Hall (Capacity:200)" ? (
                        <>
                          <button
                            className={
                              venueItems[index].quantity === 0
                                ? "btn-warning btn-disabled"
                                : "btn-minus btn-warning"
                            }
                            onClick={() => handleRemoveFromCart(index)}
                          >
                            &#8211;
                          </button>
                          <span className="selected_count">
                            {venueItems[index].quantity > 0
                              ? ` ${venueItems[index].quantity}`
                              : "0"}
                          </span>
                          <button
                            className={
                              remainingAuditoriumQuantity === 0
                                ? "btn-success btn-disabled"
                                : "btn-success btn-plus"
                            }
                            onClick={() => handleAddToCart(index)}
                          >
                            &#43;
                          </button>
                        </>
                      ) : (
                        <div className="button_container">
                          <button
                            className={
                              venueItems[index].quantity === 0
                                ? " btn-warning btn-disabled"
                                : "btn-warning btn-plus"
                            }
                            onClick={() => handleRemoveFromCart(index)}
                          >
                            &#8211;
                          </button>
                          <span className="selected_count">
                            {venueItems[index].quantity > 0
                              ? ` ${venueItems[index].quantity}`
                              : "0"}
                          </span>
                          <button
                            className={
                              venueItems[index].quantity === 10
                                ? " btn-success btn-disabled"
                                : "btn-success btn-plus"
                            }
                            onClick={() => handleAddToCart(index)}
                          >
                            &#43;
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
            </div> */}
          </div>
        ) : (
          <div className="total_amount_detail">
            <CartItem hideCart={() => setShowCart(false)}/>
          </div>
        )}
      </div>
    </>
  );
};

export default ProductList;
