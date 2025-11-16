import React from 'react'
import './footer.css'
import { IoMdSend } from "react-icons/io";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <div className='footerMain-div'>
        <div className='footerMain'>
            <div className='footer-one'>
                <h3>UNIVERSITY</h3>
                <h4>Landmark Education</h4>
            </div>

            <div className='footer-two'>
                <h2>Quick Links</h2>
                <ul>
                    <li><a href="#">Work</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Products</a></li>
                    <li><a href="#">Tips & Tricks</a></li>
                </ul>
            </div>

            <div className='footer-three'>
                <h2>Programs</h2>
                <ul>
                    <li><a href="#">Air Freight</a></li>
                    <li><a href="#">Air Freight</a></li>
                    <li><a href="#">Air Freight</a></li>
                </ul>
            </div>

            <div className='footer-four'>
                <h2>Resources</h2>
                <ul>
                    <li><a href="#">FAQ</a></li>
                    <li><a href="#">Submit Ticket</a></li>
                    <li><a href="#">Contact US</a></li>
                </ul>
            </div>
        </div>

            <div className='footer-five'>
                <h2>Newsletter</h2>
                <p>Subscribe newsletter to get updates</p>
                <form action="get">
                    <input type="text" placeholder='Enter Your Email' />
                    <IoMdSend className='send-btn' />
                </form>

                <div className='socials'>
                    <FaFacebook className='fb' />
                    <FaInstagram className='ig'/>
                    <FaLinkedin className='ld'/>
                    <FaYoutube className='yt'/>
                </div>
            </div>

        <hr className='hr' />

        <div className='footer-six'>
            <h4>Copyright &copy; 2024 All rights reserved | This template was made with
            <span>&#10084;</span> by Mr. Crescent</h4> 
        </div>
    </div>
  )
}

export default Footer