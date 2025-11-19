import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import "./Footer.css"


const Footer = () => {
  return (
    <div>
      <div className="footer">
        <div className="footer-content">
          <div className="footer-name">
            <h2>CIARA COLLECTIONS</h2>
          </div>
          <div className="footer-socials">
            <FaFacebook className='footer-icon'/>
            <FaInstagram className='footer-icon'/>
            <FaTwitter className='footer-icon'/>
          </div>
        </div>
        <div className="copy">
          <p>Copyright CIARA COLLECTIONS 2025. ALL RIGHTS RESERVED</p>
        </div>
      </div>
    </div>
  )
}

export default Footer