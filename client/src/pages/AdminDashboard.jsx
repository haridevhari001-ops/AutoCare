import { useState, useEffect } from "react";
import API from "../api/axios";
import { Link } from 'react-router-dom'
import { FiClipboard, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    LineChart,
    Line,
    CartesianGrid
} from 'recharts';

function AdminDashboard() {
    const [totalServices, setTotalServices] = useState(0);
    const [totalCustomers, setTotalCustomers] = useState(0);
    const [totalBookings, setTotalBooking] = useState(0);

    const [bookingStats, setBookingStats] = useState({ pending: 0, confirmed: 0, completed: 0, cancelled: 0 });
    const [recentBookings, setRecentBookings] = useState([]);
    const [allBookings, setAllBookings] = useState([]);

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
                setAllBookings(bookings);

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
    const chartData = [
        { name: 'Pending', value: bookingStats.pending },
        { name: 'Confirmed', value: bookingStats.confirmed },
        { name: 'Completed', value: bookingStats.completed },
        { name: 'Cancelled', value: bookingStats.cancelled }
    ];

    const COLORS = ['#F59E0B', '#3B82F6', '#10B981', '#EF4444'];
    const monthlyData = Array.from({ length: 6 }, (_, index) => {
        const date = new Date();
        date.setMonth(date.getMonth() - (5 - index));

        const month = date.getMonth();
        const year = date.getFullYear();

        const count = allBookings.filter((booking) => {
            const bookingDate = new Date(booking.createdAt);

            return (
                bookingDate.getMonth() === month &&
                bookingDate.getFullYear() === year
            );
        }).length;

        return {
            month: date.toLocaleString('en-IN', { month: 'short' }),
            bookings: count
        };


    });
    const bookingTrend = monthlyData.map((item) => ({
        bookings: item.bookings
    }));
    return (
        <div className="admin-dashboard">

            <h1>AutoCare Admin Dashboard</h1>
            <p>Welcome, Admin! Manage your services here.</p>

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <h3>Total Services</h3>
                    <h1>{totalServices}</h1>

                    <ResponsiveContainer width="100%" height={50}>
                        <LineChart data={bookingTrend}>
                            <Line
                                type="monotone"
                                dataKey="bookings"
                                stroke="#10B981"
                                strokeWidth={3}
                                dot={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="dashboard-card">
                    <h3>Total Customers</h3>
                    <h1>{totalCustomers}</h1>

                    <ResponsiveContainer width="100%" height={50}>
                        <LineChart data={bookingTrend}>
                            <Line
                                type="monotone"
                                dataKey="bookings"
                                stroke="#F59E0B"
                                strokeWidth={3}
                                dot={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="dashboard-card">
                    <h3>Total Bookings</h3>
                    <h1>{totalBookings}</h1>

                    <ResponsiveContainer width="100%" height={50}>
                        <LineChart data={bookingTrend}>
                            <Line
                                type="monotone"
                                dataKey="bookings"
                                stroke="#3B82F6"
                                strokeWidth={3}
                                dot={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>

                    <small>Last 6 months</small>
                </div>

            </div>
            <div className="dashboard-chart">
                <h2>Booking Status Overview</h2>

                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={110}
                            paddingAngle={4}
                            dataKey="value"
                            nameKey="name"
                        >
                            {chartData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index]}
                                />
                            ))}
                        </Pie>

                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="dashboard-chart">
                <h2>Monthly Bookings</h2>

                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Legend />

                        <Bar
                            dataKey="bookings"
                            fill="#3B82F6"
                            name="Bookings"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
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
