import React, { useState } from "react";
import "./App.css";
import ProductList from "./ProductList";
import AboutUs from "./AboutUs";

function App() {
  const [showProductDisplay, setShowProductDisplay] = useState(false);

  const handleGetStarted = () => {
    setShowProductDisplay(true);
  };

  return (
    <div className="app-container">
      {!showProductDisplay ? (
        <header className="first_page">
          <div className="main_event">
            <div className="first_page_name_btn">
              <h1 className="budget_heading">Welcome to Paradise Nursery</h1>
              <p className="budget_sentence">Where Green Meets Serenity</p>
              <div className="getstarted_btn">
                <button onClick={() => handleGetStarted()} className="get-started-btn">
                  Get Started
                </button>
              </div>
            </div>
            <div className="aboutus_main">
              <AboutUs />
            </div>
          </div>
        </header>
      ) : (
        <div className={`event-list-container ${showProductDisplay ? 'visible' : ''}`}>
          <ProductList hideDisplay={() => setShowProductDisplay(false)} />
        </div>
      )}
    </div>
  );
}

export default App;
