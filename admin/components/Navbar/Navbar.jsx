import React from 'react';
import './Navbar.css';
import { assets } from "../../src/assets/assets.js";

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='navbar-left'>
        <img className='logo' src={assets.logo} alt="Logo" />
        <span className='admin-title'>Admin Panel</span>
      </div>
      <img className='profile' src={assets.profile_image} alt="Profile" />
    </div>
  );
};

export default Navbar;
