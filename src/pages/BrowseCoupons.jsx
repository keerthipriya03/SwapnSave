import React from "react";
import { useNavigate } from "react-router-dom";

const sampleCoupons = [
  {
    id: 1,
    title: "50% Off Pizza Deal",
    seller: "John Doe",
    price: "$5",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 2,
    title: "Event Ticket - Coldplay Concert",
    seller: "Jane Smith",
    price: "$80",
    image: "https://via.placeholder.com/200",
  },
];

function BrowseCoupons() {
  const navigate = useNavigate();

  return (
    <div className="container p-5 rounded shadow" style={{ background: 'linear-gradient(to bottom, #C7B8EA, #87CEEB)' }}>
      <h2 className="text-center mb-4">Browse Coupons</h2>
      <div className="row">
        {sampleCoupons.map((item) => (
          <div className="col-md-4 mb-4" key={item.id}>
            <div className="card shadow-sm">
              <img src={item.image} className="card-img-top" alt={item.title} />
              <div className="card-body">
                <h5 className="card-title">{item.title}</h5>
                <p>Seller: {item.seller}</p>
                <p>Price: {item.price}</p>
                <button
                  className="btn btn-primary me-2"
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  View
                </button>
                <button className="btn btn-outline-success">💬 Chat</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrowseCoupons;


