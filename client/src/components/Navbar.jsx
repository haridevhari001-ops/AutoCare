
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = sessionStorage.getItem('user');

        setUser(storedUser ? JSON.parse(storedUser) : null);
    }, [location]);

    const handleLogout = () => {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');

        setUser(null);
        setMenuOpen(false);
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to="/">AutoCare</Link>
            </div>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
            >
                {menuOpen ? <FiX /> : <FiMenu />}
            </button>

            <ul className={`navbar-links ${menuOpen ? 'active' : ''}`}>
                <li>
                    <Link to="/" onClick={() => setMenuOpen(false)}>
                        Home
                    </Link>
                </li>

                <li>
                    <a href="/#services" onClick={() => setMenuOpen(false)}>
                        Services
                    </a>
                </li>

                <li>
                    <a href="/#about" onClick={() => setMenuOpen(false)}>
                        About
                    </a>
                </li>

                <li>
                    <a href="/#contact" onClick={() => setMenuOpen(false)}>
                        Contact
                    </a>
                </li>

                {user?.role === 'user' && (
                    <li>
                        <Link
                            to="/my-bookings"
                            onClick={() => setMenuOpen(false)}
                        >
                            My Bookings
                        </Link>
                    </li>
                )}

                {user?.role === 'admin' && (
                    <li>
                        <Link
                            to="/admin"
                            className="admin-dashboard-link"
                            onClick={() => setMenuOpen(false)}
                        >
                            Admin Dashboard
                        </Link>
                    </li>
                )}
            </ul>

            <div className="navbar-login">
                {user ? (
                    <>
                        <span className="navbar-user-name">
                            Welcome, {user.name}
                        </span>

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
