import React from 'react'

function About() {
    return (
        <section className="about-section" id="about">
            <div className="about-container">
                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9"
                        alt="Professional car detailing"
                    />
                </div>

                <div className="about-content">
                    <span>ABOUT AUTOCARE</span>
                    <h1>More Than Care. It's Perfection.</h1>
                    <p>
                        At AutoCare, we specialize in premium automotive
                        appearance care. From ceramic coating and paint
                        protection to car wrapping and interior detailing,
                        we help keep your vehicle looking its best.
                    </p>
                    <p>
                        Our goal is to deliver quality workmanship,
                        attention to detail, and an exceptional experience
                        for every car owner.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default About;