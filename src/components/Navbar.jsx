// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
// import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("swapnsaveUser");

  const handleLogout = () => {
    localStorage.removeItem("swapnsaveUser");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top px-4">
      <Link className="navbar-brand fw-bold" to="/">SwapnSave</Link>

      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navMenu">
        <ul className="navbar-nav me-auto">
          <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/add-listing">Add Listing</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/browse">Browse Coupons</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/chat">Chat</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/profile">Profile</Link></li>
        </ul>

        <div className="d-flex">
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="btn btn-outline-light mx-1">Login</Link>
              <Link to="/signup" className="btn btn-warning mx-1">Signup</Link>
            </>
          ) : (
            <button className="btn btn-danger mx-1" onClick={handleLogout}>Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;





// import React from "react";
// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <h1 className="logo">SwapnSave</h1>
//       <ul className="nav-links">
//         <li><Link to="/">Home</Link></li>
//         <li><Link to="/listings">Deals</Link></li>
//         <li><Link to="/create">Sell</Link></li>
//         <li><Link to="/chat">Chat</Link></li>
//         <li><Link to="/profile">Profile</Link></li>
//       </ul>
//       <button className="btn">Login</button>
//     </nav>
//   );
// }

// export default Navbar;
