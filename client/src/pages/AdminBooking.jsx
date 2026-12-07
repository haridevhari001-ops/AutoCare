import React, { useState, useEffect } from 'react'
import API from '../api/axios'


function AdminBooking() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const token = sessionStorage.getItem('token');

                const response = await API.get('/bookings', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setBookings(response.data.bookings);

            } catch (error) {
                console.error('Error fetching bookings:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);
    if (loading) {
        return <h2>Loading booking...</h2>
    }

    const handleStatusChange = async (bookingId, newStatus) => {
        console.log('Selected status:', newStatus);
        try {
            const token = sessionStorage.getItem('token');

            const response = await API.put(
                `/bookings/${bookingId}`,
                { status: newStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            // update the booking in react state
            setBookings((prevBookings) =>
                prevBookings.map((booking) =>
                    booking._id === bookingId ?
                        { ...booking, status: response.data.booking.status }
                        : booking
                )
            );

            alert('Booking status updated successfully!');
        } catch (error) {
            console.error('Error updating booking:', error);
            console.log('Backend response:', error.response?.data);
        }
    }


    return (
        <section className="admin-booking">
            <h2>Manage Bookings</h2>
            {successMessage && (
                <div className="booking-success-popup">
                    {successMessage}
                    <button onClick={() => setSuccessMessage('')}>
                        ×
                    </button>
                </div>
            )}
            <p>View and manage all customer bookings.</p>
            <h3>Total Bookings: {bookings.length}</h3>

            {bookings.length === 0 ? (
                <p>No booking found.</p>
            ) : (
                bookings.map((booking) => (
                    <div className="admin-booking-card" key={booking._id}>
                        <h3>
                            {booking.serviceName || booking.service?.name}
                        </h3>

                        {booking.service?.category && (
                            <p>Category: {booking.service.category}</p>
                        )}

                        {booking.serviceCenter && (
                            <div className="admin-center-details">
                                <p>
                                    Service Center: {booking.serviceCenter.name}
                                </p>
                                <p>
                                    Provider Type: {booking.serviceCenter.providerType}
                                </p>
                                <p>
                                    Location: {booking.serviceCenter.address}, {booking.serviceCenter.city}
                                </p>
                                <p>
                                    Phone: {booking.serviceCenter.phone}
                                </p>
                            </div>
                        )}

                        <div className="admin-customer-details">
                            <h4>Customer Details</h4>

                            <p>
                                Name: {booking.customerName || booking.user?.name}
                            </p>

                            <p>
                                Email: {booking.customerEmail || booking.user?.email}
                            </p>

                            <p>
                                Phone: {booking.customerPhone || 'Not provided'}
                            </p>
                        </div>

                        {booking.vehicle && (
                            <div className="admin-vehicle-details">
                                <h4>Vehicle Details</h4>

                                <p>Brand: {booking.vehicle.brand}</p>
                                <p>Model: {booking.vehicle.model}</p>
                                <p>Registration: {booking.vehicle.registrationNumber}</p>
                            </div>
                        )}

                        {booking.instructions && (
                            <div className="admin-booking-instructions">
                                <h4>Additional Instructions</h4>
                                <p>{booking.instructions}</p>
                            </div>
                        )}

                        <p>
                            Booking Date: {new Date(booking.bookingDate).toLocaleDateString('en-IN')}                        </p>
                        <div className="form-group">
                            <label htmlFor={`status-${booking._id}`}>
                                Update Status:
                            </label>
                            <select
                                id={`status-${booking._id}`}
                                value={booking.status}
                                onChange={(e) =>
                                    handleStatusChange(booking._id, e.target.value)
                                }
                            >
                                <option value="Pending">Pending</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>
                    </div>
                ))
            )}
        </section>
    );
}
export default AdminBooking;