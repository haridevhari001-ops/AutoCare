import React from 'react'


function Contact() {
    return (
        <section className='contact-section ' id='contact'>
            <div className='contact-container'>
                <div className='contact-content'>
                    <span>GET IN TOUCH</span>
                    <h1>Lets Make Your Car Stand Out.</h1>
                    <p>
                        Have questions about our detailing,
                        ceramic coating, or customization services?
                        Contact us to discuss your requirements.
                    </p>
                    <div className='contact-info'>
                        <p><strong>Email:</strong> info@autocare.com</p>
                        <p><strong>Phone:</strong> 91+ 9876543210</p>
                        <p><strong>Location:</strong>Kerala,India</p>
                    </div>
                </div>
                <div className='contact-card'>
                    <h2>Ready to Upgrade Your Car?</h2>
                    <p>Explore our premium automotive care services.</p>
                    <a href='/#services' className='contact-button'>
                        Explore Services
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Contact