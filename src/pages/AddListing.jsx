import React, { useState } from "react";

function AddListing() {
  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    price: "",
    expiry: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Listing Submitted Successfully!");
    console.log(form);
  };

  return (
    <div className="col-md-6 mx-auto p-5 rounded shadow" style={{ background: 'linear-gradient(to bottom, #C7B8EA, #87CEEB)' }}>
      <h2 className="mb-4 text-center">Add New Coupon/Ticket</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-3" name="title" placeholder="Title" onChange={handleChange} />
        <select className="form-control mb-3" name="category" onChange={handleChange}>
          <option>Select Category</option>
          <option>Movie</option>
          <option>Travel</option>
          <option>Event</option>
        </select>
        <textarea className="form-control mb-3" name="description" placeholder="Description" onChange={handleChange}></textarea>
        <input className="form-control mb-3" name="price" placeholder="Price (optional)" onChange={handleChange} />
        <input className="form-control mb-3" type="date" name="expiry" onChange={handleChange} />
        <button type="submit" className="btn btn-success w-100">Submit</button>
      </form>
    </div>
  );
}

export default AddListing;


