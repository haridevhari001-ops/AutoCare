
import { useEffect, useState } from 'react';
import API from '../api/axios';

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMyBookings = async () => {
            try {
                const token = sessionStorage.getItem('token');

                const response = await API.get('/bookings/my-bookings', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setBookings(response.data.bookings);

            } catch (err) {
                setError(err.message);

            } finally {
                setLoading(false);
            }
        };

        fetchMyBookings();
    }, []);

    const handleCancelBooking = async (bookingId) => {
        try {
            const token = sessionStorage.getItem('token');

            const response = await API.put(`/bookings/cancel/${bookingId}`, {}, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
            );
            alert(response.data.message);

            setBookings((prevBookings) => prevBookings.map((booking) =>
                booking._id === bookingId ? { ...booking, status: 'Cancelled' } : booking));
        } catch (error) {
            console.error('Cancellation Error:', error);
            console.log('Backend Response:', error.response?.data);

            alert(error.response?.data?.message || 'Failed to cancel booking');
        }
    }

    return (
        <div className="my-bookings">
            <h1>My Bookings</h1>

            {loading && <p>Loading bookings...</p>}

            {error && <p className="error-message">{error}</p>}

            {!loading && !error && bookings.length === 0 && (
                <p>You haven't booked any services yet.</p>
            )}

            {!loading && bookings.map((booking) => (
                <div className="my-bookings-card" key={booking._id}>

                    <div className="my-booking-image">
                        {booking.service?.image ? (
                            <img
                                src={booking.service.image}
                                alt={booking.service.name}
                            />
                        ) : (
                            <div className="booking-image-placeholder">
                                <span>🚗</span>
                                <p>AutoCare Service</p>
                            </div>
                        )}
                    </div>

                    <div className="my-booking-details">
                        <h3>
                            {booking.serviceName || booking.service?.name}
                        </h3>

                        {booking.service?.category && (
                            <p>Category: {booking.service.category}</p>
                        )}

                        {booking.service?.price !== undefined && (
                            <p className="booking-price">
                                ₹{booking.service.price}
                            </p>
                        )}

                        {booking.serviceCenter && (
                            <div className="booking-center-details">
                                <p>
                                    Service Center: {booking.serviceCenter.name}
                                </p>
                                <p>
                                    Location: {booking.serviceCenter.address}, {booking.serviceCenter.city}
                                </p>
                                <p>
                                    Phone: {booking.serviceCenter.phone}
                                </p>
                            </div>
                        )}
                        <div className="booking-customer-details">
                            <h4>Customer Details</h4>

                            <p>Name: {booking.customerName || 'Not available'}</p>
                            <p>Email: {booking.customerEmail || 'Not available'}</p>
                            <p>Phone: {booking.customerPhone || 'Not provided'}</p>
                        </div>

                        {booking.vehicle && (
                            <div className="booking-vehicle-details">
                                <h4>Vehicle Details</h4>

                                <p>Brand: {booking.vehicle.brand}</p>
                                <p>Model: {booking.vehicle.model}</p>
                                <p>Registration: {booking.vehicle.registrationNumber}</p>
                            </div>
                        )}

                        {booking.instructions && (
                            <div className="booking-instructions">
                                <h4>Additional Instructions</h4>
                                <p>{booking.instructions}</p>
                            </div>
                        )}

                        <p>
                            Booking Date: {
                                new Date(booking.bookingDate).toLocaleDateString('en-IN')
                            }
                        </p>

                        <p className={`booking-status-badge ${booking.status?.toLowerCase()}`}>
                            {booking.status}
                        </p>
                        {['Pending', 'Confirmed'].includes(booking.status) && (
                            <button onClick={() => handleCancelBooking(booking._id)}
                                className='cancel-booking-btn'>
                                Cancel Booking
                            </button>
                        )}
                    </div>

                </div>
            ))}
        </div>
    );
}

export default MyBookings;
