import React from "react";

function Profile() {
  return (
    <div className="col-md-6 mx-auto text-center p-5 rounded shadow" style={{ background: 'linear-gradient(to bottom, #C7B8EA, #87CEEB)' }}>
      <h2>My Profile</h2>
      <img
        src="https://via.placeholder.com/100"
        className="rounded-circle my-3"
        alt="profile"
      />
      <h5>Username: Demo User</h5>
      <p>Email: demo@example.com</p>

      <h4 className="mt-4">My Listings</h4>
      <ul className="list-group">
        <li className="list-group-item">🎫 Movie Ticket - Avengers</li>
        <li className="list-group-item">✈️ Travel Pass - Delhi to Mumbai</li>
      </ul>

      <button className="btn btn-outline-secondary mt-3">Edit Profile</button>
    </div>
  );
}

export default Profile;



