import React from 'react'
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import API from '../api/axios'

function ServiceDetails() {
    const { id } = useParams();
    const [services, setServices] = useState(null);
    const [bookingDate, setBookingDate] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [carBrand, setCarBrand] = useState('');
    const [carModel, setCarModel] = useState('');
    const [registrationNumber, setRegistrationNumber] = useState('');
    const [instructions, setInstructions] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [bookingLoading, setBookingLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [showLoginPopup, setShowLoginPopup] = useState(false);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await API.get(`/services/${id}`)
                setServices(response.data.service);
            } catch (error) {
                console.error("Error fetching Service:", error);
            }
        }
        fetchServices();
    }, [id]);

    const handleBooking = async () => {
        setMessage('');
        setError('');
        const token = sessionStorage.getItem('token');

        if (!token) {
            setShowLoginPopup(true);
            return;
        }

        if (!bookingDate) {
            setError('Please select a booking date.');
            return;
        }

        if (!bookingDate) {
            setError('Please select a booking date.');
            return;
        }

        if (
            !customerPhone.trim() ||
            !carBrand.trim() ||
            !carModel.trim() ||
            !registrationNumber.trim()
        ) {
            setError('Please complete all customer and vehicle details.');
            return;
        }

        try {
            setBookingLoading(true);


            if (!token) {
                setError('Please login to book a service.');
                return;
            }

            const response = await API.post(
                '/bookings',
                {
                    service: services._id,
                    bookingDate,
                    customerPhone,
                    vehicle: {
                        brand: carBrand,
                        model: carModel,
                        registrationNumber
                    },
                    instructions
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);
            setShowPopup(true);

            setBookingDate('');
            setCustomerPhone('');
            setCarBrand('');
            setCarModel('');
            setRegistrationNumber('');
            setInstructions('');

        } catch (error) {
            setError(
                error.response?.data?.message || 'Booking failed. Please try again.'
            );
        } finally {
            setBookingLoading(false);
        }
    };
    if (!services) {
        return <h2>Loading service details...</h2>;
    }
    return (
        <section className="details-section">
            {showLoginPopup && (
                <div className="login-popup-overlay">
                    <div className="login-popup">
                        <div className="login-popup-icon">
                            <span>🔒</span>
                        </div>

                        <h2>Login Required</h2>

                        <p>
                            Ready to give your car the care it deserves?
                            Please login or create an account to book this service.
                        </p>

                        <Link to="/login" className="login-popup-btn">
                            Login to Continue
                        </Link>

                        <Link to="/register" className="register-popup-btn">
                            Create an Account
                        </Link>

                        <button
                            className="close-login-popup"
                            onClick={() => setShowLoginPopup(false)}
                        >
                            Maybe Later
                        </button>
                    </div>
                </div>
            )}

            <div className="details-container">

                {/* Service Image */}
                <div className="details-image">
                    {services.image ? (
                        <img src={services.image} alt={services.name} />
                    ) : (
                        <p>Image not available</p>
                    )}
                </div>

                {/* Service Information */}
                <div className="details-content">

                    <span className="details-category">
                        {services.category}
                    </span>

                    <h1>{services.name}</h1>

                    <p>{services.description}</p>

                    <div className="details-info">
                        <div>
                            <span>Service Price</span>
                            <h2>₹{services.price.toLocaleString('en-IN')}</h2>
                        </div>

                        <div>
                            <span>Duration</span>
                            <h2>{services.duration} Days</h2>
                        </div>
                    </div>
                    <div className='booking-section'>
                        <h3>Book This Service</h3>
                        <label htmlFor='bookingDate'>Select Booking Date</label>
                        <input type='date'
                            id='bookingDate'
                            value={bookingDate}
                            min={new Date().toISOString().split('T')[0]}
                            onChange={(e) => setBookingDate(e.target.value)}
                        />
                        <h4>Customer Details</h4>

                        <label>Phone Number</label>
                        <input
                            type="tel"
                            placeholder="Enter your phone number"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            pattern="[+]?[0-9 -]{7,15}"
                            required
                        />

                        <h4>Vehicle Details</h4>

                        <label>Car Brand</label>
                        <input
                            type="text"
                            placeholder="e.g. Toyota"
                            value={carBrand}
                            onChange={(e) => setCarBrand(e.target.value)}
                            required
                        />

                        <label>Car Model</label>
                        <input
                            type="text"
                            placeholder="e.g. Innova Crysta"
                            value={carModel}
                            onChange={(e) => setCarModel(e.target.value)}
                            required
                        />

                        <label>Registration Number</label>
                        <input
                            type="text"
                            placeholder="e.g. KL 11 AB 1234"
                            value={registrationNumber}
                            onChange={(e) => setRegistrationNumber(e.target.value)}
                            required
                        />

                        <label>Additional Instructions (Optional)</label>
                        <textarea
                            placeholder="Describe any specific requirements..."
                            value={instructions}
                            onChange={(e) => setInstructions(e.target.value)}
                        />
                        <button onClick={handleBooking} disabled={bookingLoading}>
                            {bookingLoading ? 'Booking...' : 'Book now'}
                        </button>
                        {message && <p className='success-message'>{message}</p>}
                        {error && <p className='error-message'>{error}</p>}
                    </div>

                    <Link to="/" className="back-button">
                        ← Back to Services
                    </Link>

                </div>

            </div>
            {showPopup && (
                <div className="booking-popup-overlay">
                    <div className="booking-popup">

                        <div className="popup-success-icon">
                            ✓
                        </div>

                        <h2>Booking Successful!</h2>

                        <p>
                            Your service booking has been successfully placed.
                            Thank you for choosing AutoCare!
                        </p>

                        <button onClick={() => setShowPopup(false)}>
                            Continue
                        </button>

                    </div>
                </div>
            )}
        </section>
    );
}

export default ServiceDetails