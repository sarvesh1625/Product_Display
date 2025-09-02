import React from 'react';
import './stores/html.css';

function Html() {
  return (
    <div className="container">
      <div className="header">
        <h1>Welcome to Our E-commerce Store</h1>
      </div>

      <div className="section">
        <label htmlFor="firstName" className="label">First Name</label>
        <input type="text" id="firstName" className="input" placeholder="Enter your first name" />

        <label htmlFor="lastName" className="label">Last Name</label>
        <input type="text" id="lastName" className="input" placeholder="Enter your last name" />

        <label htmlFor="email" className="label">Email</label>
        <input type="email" id="email" className="input" placeholder="Enter your email" />

        <label htmlFor="password" className="label">Password</label>
        <input type="password" id="password" className="input" placeholder="Enter your password" />

        <button className="btn">Sign Up</button>
        <p className="text">Already have an account? <a href="#">Sign In</a></p>
      </div>
    </div>
  );
}

export default Html;
