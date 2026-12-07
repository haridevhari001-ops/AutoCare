import { useState, useEffect } from "react";
import API from "../api/axios";
import { Link } from 'react-router-dom'
import { FiClipboard,FiArrowUpRight,FiMapPin } from "react-icons/fi";

function AdminDashboard() {
    const [totalServices, setTotalServices] = useState(0);
    const [totalCustomers, setTotalCustomers] = useState(0);
    const [totalBookings, setTotalBooking] = useState(0);

    const [bookingStats, setBookingStats] = useState({ pending: 0, confirmed: 0, completed: 0, cancelled: 0 });
    const [recentBookings, setRecentBookings] = useState([]);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await API.get('/services?limit=50');

                setTotalServices(response.data.totalServices);
            } catch (error) {
                console.error('Error fetching services:', error);
            }
        };

        fetchServices();
    }, []);
    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const token = sessionStorage.getItem('token');

                const response = await API.get('/users/count', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setTotalCustomers(response.data.totalCustomers)

            } catch (error) {
                console.log('Error fetching customers:', error);
            }
        }
        fetchCustomers();
    }, []);

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                const token = sessionStorage.getItem('token');

                const response = await API.get('/bookings', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setTotalBooking(response.data.totalBookings);

                const bookings = response.data.bookings;
                setRecentBookings(bookings.slice(0, 5));
                setBookingStats({
                    pending: bookings.filter(b => b.status === 'Pending').length,
                    confirmed: bookings.filter(b => b.status === 'Confirmed').length,
                    completed: bookings.filter(b => b.status === 'Completed').length,
                    cancelled: bookings.filter(b => b.status === 'Cancelled').length
                });

            } catch (error) {
                console.error('Error fetchin bookings:', error);
            }
        };
        fetchBooking();
    }, []);
    return (
        <div className="admin-dashboard">

            <h1>AutoCare Admin Dashboard</h1>
            <p>Welcome, Admin! Manage your services here.</p>

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <h3>Total Services</h3>
                    <h1>{totalServices}</h1>
                </div>

                <div className="dashboard-card">
                    <h3>Total Customers</h3>
                    <h1>{totalCustomers}</h1>
                </div>

                <div className="dashboard-card">
                    <h3>Total Bookings</h3>
                    <h1>{totalBookings}</h1>
                </div>

            </div>
            <div className="recent-bookings">
                <h2>Recent Bookings</h2>

                {recentBookings.length === 0 ? (
                    <p>No recent bookings found.</p>
                ) : (
                    <div className="recent-bookings-list">
                        {recentBookings.map((booking) => (
                            <div className="recent-booking-item" key={booking._id}>
                                <div>
                                    <h3>
                                        {booking.serviceName || booking.service?.name}
                                    </h3>
                                    <p>Customer: {booking.user?.name}</p>
                                    <p>
                                        Date: {new Date(booking.bookingDate).toLocaleDateString()}
                                    </p>
                                </div>

                                <span className={`booking-status ${booking.status.toLowerCase()}`}>
                                    {booking.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="dashboard-actions">

                <Link to="/admin/bookings" className="dashboard-action-btn">
                    <FiClipboard className="action-icon" />
                    <span>Manage Bookings</span>
                    <FiArrowUpRight className="action-arrow" />
                </Link>

                <Link to="/admin/service-centers" className="dashboard-action-btn">
                    <FiMapPin className="action-icon" />
                    <span>Manage Service Centres</span>
                    <FiArrowUpRight className="action-arrow" />
                </Link>

            </div>
        </div >
    );
}

export default AdminDashboard;
