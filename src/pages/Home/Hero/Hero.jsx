import React from "react";
import { Link } from "react-router-dom";
import './Hero.css'
import model from '../../../assets/model.jpg'
function Hero() {
  return (
    <section className="hero bg-dark text-light position-relative overflow-hidden">
      <div className="container py-5 position-relative z-2">
        <div className="row align-items-center">
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="display-4 fw-bold">
              Elevate Your <span className="text-warning">Style</span>
            </h1>
            <p className="lead mt-3">
              Discover premium men's fashion – shirts, t-shirts, and trousers
              designed for confidence and comfort.
            </p>
            <div className="mt-4">
              <Link to="/shop" className="btn btn-warning btn-lg me-3 fw-semibold">
                Shop Now
              </Link>
            </div>
          </div>
          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <img
              src={model}
              className="img-fluid rounded shadow-lg"
              alt="Men’s Fashion"
            />
          </div>
        </div>
      </div>
      <div className="position-absolute top-0 start-0 w-100 h-100">
        <img
          src={model} 
          className="w-100 h-100 object-fit-cover opacity-50"
          alt="Background"
        />
      </div>
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>
    </section>
  );
}

export default Hero;
