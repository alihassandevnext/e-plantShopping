import { useState } from "react";
import ProductList from "./ProductList";
import "./App.css";
import AboutUs from "./AboutUs";

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
  };

  return (
    <div className="app-container">
      {/* Conditional Rendering for clean view switching */}
      {showProductList ? (
        <div className="product-list-container">
          <ProductList onHomeClick={handleHomeClick} />
        </div>
      ) : (
        <div className="landing-page">
          <div className="background-image"></div>
          <div className="content">
            {/* Left Side Content */}
            <div className="landing_content">
              <h1>
                Welcome To
                <br />
                Paradise Nursery
              </h1>
              <div className="divider"></div>
              <p>Where Green Meets Serenity</p>
              <button
                className="get-started-button"
                onClick={handleGetStartedClick}
              >
                Get Started
              </button>
            </div>
            {/* Right Side Content */}
            <div className="aboutus_container">
              <AboutUs />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
