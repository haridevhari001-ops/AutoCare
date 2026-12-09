import { useState } from 'react';
import API from '../api/axios';
import { useSearchParams, useNavigate } from 'react-router-dom';

function FindCenters() {
    const [searchParams] = useSearchParams();
    const providerType = searchParams.get('type');

    const [city, setCity] = useState('');
    const [pincode, setPincode] = useState('');
    const [centers, setCenters] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const [selectedCenter, setSelectedCenter] = useState(null);
    const [selectedService, setSelectedService] = useState('');
    const [bookingDate, setBookingDate] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [carBrand, setCarBrand] = useState('');
    const [carModel, setCarModel] = useState('');
    const [registrationNumber, setRegistrationNumber] = useState('');
    const [instructions, setInstructions] = useState('');
    const [bookingMessage, setBookingMessage] = useState('');
    const [showLoginPopup, setShowLoginPopup] = useState(false);

    const title = providerType === 'general'
        ? 'Find General Car Service Centers'
        : 'Find Detailing Centers';


    const searchNearby = async (latitude, longitude) => {
        try {
            setLoading(true);
            setError('');

            console.log('Sending location:', {
                latitude,
                longitude,
                providerType
            });

            const response = await API.get('/service-centers/nearby', {
                params: {
                    latitude,
                    longitude,
                    providerType
                }
            });

            console.log('Nearby API response:', response.data);

            setCenters(response.data.serviceCenters || []);

        } catch (error) {
            console.error(
                'Nearby search failed:',
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                'Unable to find nearby service centers.'
            );

            setCenters([]);
        } finally {
            setLoading(false);
        }
    };



    const handleLocationSearch = () => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser.');
            return;
        }

        setLoading(true);
        setError('');

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                console.log('Current location:', latitude, longitude);

                searchNearby(latitude, longitude);
            },

            (error) => {
                setLoading(false);

                console.error('Geolocation error:', error.code, error.message);

                switch (error.code) {
                    case 1:
                        setError('Location permission denied. Please allow location access.');
                        break;

                    case 2:
                        setError('Unable to detect your current location.');
                        break;

                    case 3:
                        setError('Location request timed out. Please try again.');
                        break;

                    default:
                        setError('Something went wrong while detecting your location.');
                }
            },

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        );
    };

    const handleManualSearch = async (e) => {
        e.preventDefault();

        if (!city.trim() && !pincode.trim()) {
            setError('Please enter a city or PIN code.');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const response = await API.get('/service-centers', {
                params: {
                    city: city.trim() || undefined,
                    pincode: pincode.trim() || undefined,
                    providerType
                }
            });

            setCenters(response.data.serviceCenters);
        } catch (error) {
            setError('Unable to search service centers.');
        } finally {
            setLoading(false);
        }
    };


    const handleBooking = async (e) => {
        e.preventDefault();

        const token = sessionStorage.getItem('token');

        if (!token) {
            setShowLoginPopup(true);
            return;
        }

        try {

            const response = await API.post('/bookings', {
                serviceCenter: selectedCenter._id,
                serviceName: selectedService,
                bookingDate,
                customerPhone,
                vehicle: {
                    brand: carBrand,
                    model: carModel,
                    registrationNumber
                },
                instructions
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setBookingMessage('Booking request submitted successfully!');

            setTimeout(() => {
                navigate('/my-bookings');
            }, 2000);

            setSelectedCenter(null);
            setSelectedService('');
            setBookingDate('');
            setCustomerPhone('');
            setCarBrand('');
            setCarModel('');
            setRegistrationNumber('');
            setInstructions('');

        } catch (error) {
            setBookingMessage(
                error.response?.data?.message || 'Booking failed. Please try again.'
            );
        }
    };

    return (
        <section className="find-centers">
            <h1>{title}</h1>
            <p>Find the right automotive care provider near you.</p>

            <button onClick={handleLocationSearch}>
                Use My Current Location
            </button>

            <h3>Or Search Manually</h3>

            <form onSubmit={handleManualSearch}>
                <input
                    type="text"
                    placeholder="Enter city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter PIN code"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                />

                <button type="submit">Search</button>
            </form>

            {loading && <p>Searching...</p>}
            {error && <p>{error}</p>}

            <div className="centers-container">
                {centers.map((center) => (
                    <div key={center._id} className="center-card">
                        <div className="center-card-content">
                            <span className="center-type">
                                {center.providerType === 'general'
                                    ? 'GENERAL SERVICE'
                                    : 'DETAILING & PROTECTION'}
                            </span>

                            <h2>{center.name}</h2>

                            <p>{center.description}</p>

                            <p>📍 {center.address}, {center.city}, {center.state} - {center.pincode}</p>

                            <p>📞 {center.phone}</p>

                            <div className="center-services">
                                {center.services.map((service, index) => (
                                    <span key={index}>{service}</span>
                                ))}
                            </div>

                            <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${center.location.coordinates[1]},${center.location.coordinates[0]}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="directions-button"
                            >
                                Get Directions
                            </a>
                            <button
                                onClick={() => {
                                    setSelectedCenter(center);
                                    setSelectedService('');
                                    setBookingMessage('');
                                }}
                            >
                                Request Booking
                            </button>
                        </div>

                    </div>
                ))}
                {selectedCenter && (
                    <div className="booking-form-container">
                        <h2>Request a Booking</h2>

                        <p>Service Center: {selectedCenter.name}</p>


                        <form onSubmit={handleBooking}>
                            <h3>Customer Details</h3>

                            <label>Phone Number</label>
                            <input
                                type="tel"
                                placeholder="Enter your phone number"
                                value={customerPhone}
                                onChange={(e) => setCustomerPhone(e.target.value)}
                                pattern="[+]?[0-9\x20\x2d]{7,15}"
                                required
                            />

                            <h3>Vehicle Details</h3>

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

                            <h3>Service Details</h3>

                            <label>Select Service</label>
                            <select
                                value={selectedService}
                                onChange={(e) => setSelectedService(e.target.value)}
                                required
                            >
                                <option value="">Choose a service</option>

                                {selectedCenter.services.map((service, index) => (
                                    <option key={index} value={service}>
                                        {service}
                                    </option>
                                ))}
                            </select>

                            <label>Preferred Date</label>
                            <input
                                type="date"
                                value={bookingDate}
                                min={new Date().toISOString().split('T')[0]}
                                onChange={(e) => setBookingDate(e.target.value)}
                                required
                            />

                            <label>Additional Instructions (Optional)</label>
                            <textarea
                                placeholder="Describe any specific requirements..."
                                value={instructions}
                                onChange={(e) => setInstructions(e.target.value)}
                            />

                            <button type="submit">
                                Submit Booking Request
                            </button>

                            <button
                                type="button"
                                onClick={() => setSelectedCenter(null)}
                            >
                                Close
                            </button>
                        </form>

                    </div>
                )}

                {!loading && centers.length === 0 && !error && (
                    <p>No service centers found yet.</p>
                )}
            </div>
            {bookingMessage && (
                <div className="booking-success-alert">
                    <span>✓</span>
                    {bookingMessage}
                </div>
            )}
            {showLoginPopup && (
                <div className="login-popup-overlay">
                    <div className="login-popup">
                        <div className="login-popup-icon">
                            <span>🔒</span>
                        </div>

                        <h2>Login Required</h2>

                        <p>
                            Please login or create an account
                            to request your car service booking.
                        </p>

                        <a href="/login" className="login-popup-btn">
                            Login to Continue
                        </a>

                        <a href="/register" className="register-popup-btn">
                            Create an Account
                        </a>

                        <button
                            className="close-login-popup"
                            onClick={() => setShowLoginPopup(false)}
                        >
                            Maybe Later
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}

export default FindCenters;