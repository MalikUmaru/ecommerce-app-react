import React from "react";
import { FaStar } from "react-icons/fa";
import './Brands.css'


const Brands = () => {
  return (
    <div className="brand-container">
      <div className="strip-top">
        <ul>
          <li><FaStar/>Hot Fashion</li>
          <li><FaStar/>Unique Designs</li>
          <li><FaStar/>Hot Fashion</li>
          <li><FaStar/>Unique Designs</li>
          <li><FaStar/>Hot Fashion</li>
        </ul>
      </div>
      <div className="strip-bottom">
      <ul>
        <li><FaStar/>Hot Fashion</li>
        <li><FaStar/>Unique Designs</li>
        <li><FaStar/>Hot Fashion</li>
        <li><FaStar/>Unique Designs</li>
        <li><FaStar/>Hot Fashion</li>
      </ul>
      </div>
    </div>
  );
};

export default Brands;
