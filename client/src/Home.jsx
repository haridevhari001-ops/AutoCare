
import { useEffect, useState } from 'react';
import API from './api/axios';
import { Link } from 'react-router-dom';

function Home() {
    const [services, setServices] = useState([]);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await API.get('/services?limit=50');
                setServices(response.data.services);
            } catch (error) {
                console.error('Error fetching services:', error);
            }
        };

        fetchServices();
    }, []);

    // Scroll reveal animation
    useEffect(() => {
        const elements = document.querySelectorAll('.reveal');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, [services]);

    return (
        <main className="home-page">

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <span className="hero-tag">PREMIUM AUTOMOTIVE CARE</span>

                    <h1>
                        Your Car Deserves
                        <br />
                        <span>Something Better.</span>
                    </h1>

                    <p>
                        From everyday maintenance to premium detailing,
                        find the right automotive care for your vehicle.
                    </p>

                    <div className="hero-buttons">
                        <a href="#service-options" className="hero-primary-btn">
                            View Details. <span>→</span>
                        </a>


                    </div>

                    <div className="hero-stats">
                        <div>
                            <h3>Expert</h3>
                            <span>Service Providers</span>
                        </div>
                        <div>
                            <h3>Premium</h3>
                            <span>Car Care Solutions</span>
                        </div>
                        <div>
                            <h3>Easy</h3>
                            <span>Online Booking</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Options */}
            <section className="service-options" id="service-options">
                <div className="section-heading reveal">
                    <span className="section-tag">WHAT WE OFFER</span>
                    <h2>What Does Your Car Need?</h2>
                    <p>Choose the right care for your vehicle.</p>
                </div>

                <div className="service-options-container">

                    <div className="service-option-card general-card reveal">
                        <span className="option-number">01 / MAINTENANCE</span>
                        <div className="option-icon">⚙</div>
                        <h2>General Car Service</h2>
                        <p>
                            Keep your vehicle running smoothly with regular
                            maintenance, engine oil changes, brake service,
                            AC repair and more.
                        </p>
                        <Link to="/find-centers?type=general">
                            Find Service Centers <span>→</span>
                        </Link>
                    </div>

                    <div className="service-option-card detailing-card reveal">
                        <span className="option-number">02 / PROTECTION</span>
                        <div className="option-icon">✦</div>
                        <h2>Car Detailing & Protection</h2>
                        <p>
                            Give your vehicle a premium look with ceramic
                            coating, PPF, interior detailing, exterior
                            detailing and car wrapping.
                        </p>
                        <Link to="/find-centers?type=detailing" className='' style={{ color: '#ffffff' }}>
                            Explore Detailing Centers <span>→</span>
                        </Link>
                    </div>

                </div>
            </section>

            {/* Premium Services */}
            <section className="services-section" id="services">
                <div className="section-heading reveal">
                    <span className="section-tag">OUR COLLECTION</span>
                    <h2>Our Premium Services</h2>
                    <p>
                        Discover professional automotive solutions
                        designed to keep your car at its best.
                    </p>
                </div>

                <div className="services-container">
                    {services.map((service, index) => (
                        <div
                            className="service-card reveal"
                            key={service._id}
                            style={{ '--delay': `${(index % 3) * 120}ms` }}
                        >
                            <div className="service-image-wrapper">
                                <img
                                    src={service.image}
                                    alt={service.name}
                                    className="service-image"
                                    loading="lazy"
                                />

                                <span className="service-category">
                                    {service.category}
                                </span>
                            </div>

                            <div className="service-content">
                                <h2>{service.name}</h2>

                                <p>{service.description}</p>

                                <div className="service-info">
                                    <div>
                                        <span className="info-label">
                                            Starting from
                                        </span>
                                        <h3>
                                            ₹{service.price.toLocaleString('en-IN')}
                                        </h3>
                                    </div>

                                    <span className="duration">
                                        ◷ {service.duration} days
                                    </span>
                                </div>

                                <Link
                                    to={`/services/${service._id}`}
                                    className="service-button"
                                >
                                    View Details <span>→</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="home-cta reveal">
                <span>YOUR NEXT DRIVE STARTS HERE</span>
                <h2>Give Your Car the Care It Deserves.</h2>
                <p>
                    Find trusted service centers and book your next
                    automotive service with ease.
                </p>
                <Link to="/find-centers">
                    Find a Service Center →
                </Link>
            </section>

        </main>
    );
}

export default Home;
