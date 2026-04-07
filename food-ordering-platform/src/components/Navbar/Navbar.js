import React from 'react';
import './Navbar.css';
import { assets } from '../../Assets/assets';

const Navbar = () => {
  return (
    <div className="navbar">
      {/* LEFT: Logo */}
      <div className="navbar-left">
        <img src={assets.colourlesslogo} alt="Logo" className="logo" />
      </div>

      {/* CENTER: Search Bar */}
      <div className="navbar-center">
        <input
          type="text"
          placeholder="Search..."
          className="search-input"
        />
      </div>

      {/* RIGHT: Icons */}
      <div className="navbar-right">
        <img src={assets.notificationbell} alt="Notifications" className="icon" />
        <img src={assets.trolly} alt="Basket" className="icon" />
        <img src={assets.profile} alt="Profile" className="profile-pic" />
      </div>
    </div>
  );
};

export default Navbar;