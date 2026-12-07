
import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return (
        <section className="hero">
            <div className="hero-overlay"></div>

            <div className="hero-content">
                <span className="hero-tag">
                    <span className="hero-dot"></span>
                    PREMIUM AUTOMOTIVE EXPERIENCE
                </span>

                <h1>
                    Beyond
                    <br />
                    <span>Ordinary.</span>
                    <br />
                    Built to Impress.
                </h1>

                <p>
                    More than car care. It's a statement.
                    Discover premium detailing, advanced paint
                    protection and expert automotive services
                    designed to make every drive exceptional.
                </p>

                <div className="hero-actions">
                    <a href="/#services" className="hero-button">
                        Explore Services <span>↗</span>
                    </a>

                    <Link to="/find-centers" className="hero-link">
                        Find a Service Center <span>→</span>
                    </Link>
                </div>

                <div className="hero-bottom">
                    <span>01 — PREMIUM CARE</span>
                    <span>DETAILING · PROTECTION · PERFORMANCE</span>
                </div>
            </div>

            <div className="hero-side-text">
                AUTOCARE / EST. FOR YOUR DRIVE
            </div>
        </section>
    );
}

export default Hero;
