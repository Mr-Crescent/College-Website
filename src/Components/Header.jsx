import React from 'react'
import  './header.css'
import { FaBars, FaFacebook, FaTwitter, FaInstagram, FaSkype } from "react-icons/fa";
import { MdEmail } from "react-icons/md";


function Header() {
  return (
    <div>
      <div className='header-div'>
        <h3>ENDS TOMORROW: <span>Join Teachable for &#36; 4,800 in bonus content</span></h3>
        <div className='header-div-date'>
          <h2>Date Feature</h2>
          <a href="#">Learn More</a>
        </div>
      </div>

      <div className='title-div'> 
        <div className='title-left'>
          <div className='title-left-1'>
            <h2>UNIVERSITY</h2>
            <h4>Landmark Education</h4>
          </div>

          <div className='drop-down-menu'>
            <ul>
              <a href="#"><li>Home</li></a>
              <a href="#"><li>About</li></a>
              <a href="#"><li>Programs</li></a>
              <a href="#"><li>Blog</li></a>
              <a href="#"><li>Contact</li></a>
            </ul>
          </div>
        </div>

        <div className='right-section'>
          <div className='call-us'>
            <h2>Call Us on: <span>0716756641</span></h2>
          </div>

          <div className='social-media-links'>
            <FaFacebook className='fb1' />
            <FaTwitter className='tw1'/> 
            <FaInstagram className='ig1'/>
            <FaSkype className='sk1'/>
            <MdEmail className='mail'/>
          </div>

          <div className='title-right'>
            <FaBars className='hambuger-btn'/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header