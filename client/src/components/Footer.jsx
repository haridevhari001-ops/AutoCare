import React from 'react'
import { Link } from 'react-router-dom'


function Footer() {
    return (
        <footer className='footer'>
            <div className='footer-container'>
                <div className='footer-brand'>
                    <h2>AutoCare</h2>
                    <p>
                        Premium automotive detailing,
                        protection and customization services.
                    </p>
                </div>
                <div className='footer-links'>
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <a href='/#services'>Services</a>
                    <a href='/#About'>About</a>
                    <a href='/#contact'>Contact</a>
                </div>
                <div className='footer-contact'>
                    <h3>Contact Us</h3>
                    <p>Email:info@autocare.com</p>
                    <p>Phone:+91 98765 43210</p>
                    <p>Kerala ,India</p>
                </div>
            </div>
            <div className='footer-bottom'>
                <p>© {new Date().getFullYear()}AutoCare. All rights reserved.</p>
            </div>
        </footer>
    )
}

export default Footer