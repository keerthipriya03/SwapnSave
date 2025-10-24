import React from "react";
import { useNavigate } from "react-router-dom";
import "./page.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="text-center p-5 rounded shadow" style={{
  background: 'linear-gradient(to bottom, #C7B8EA, #87CEEB)'
}}>
      <h1 className="mb-4">🎟️ Welcome to CouponMarket</h1>
      <p className="lead">Buy, Sell, or Exchange Coupons Easily</p>

      {/* Search Bar */}
      <div className="my-4">
        <input
          type="text"
          className="form-control w-50 mx-auto"
          placeholder="Search deals..."
        />
      </div>

      {/* Popular Categories */}
      <div className="d-flex justify-content-center gap-3 flex-wrap mt-3">
        {["Movies", "Travel", "Events"].map((cat) => (
          <button key={cat} className="btn btn-outline-primary">
            {cat}
          </button>
        ))}
      </div>

      {/* CTA Button */}
      <div className="mt-5">
        <button
          className="cta-btn"
          onClick={() => navigate("/add-listing")}
        >
          List Your Coupon Now 🚀
        </button>
      </div>
    </div>
  );
}

export default Home;
