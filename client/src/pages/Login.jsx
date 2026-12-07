
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';


function Login() {
    const navigate = useNavigate();
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        try {
            const response = await API.post('/auth/login', formData);

            // store JWT token
            sessionStorage.setItem('token', response.data.token);

            // store logged-in user details
            sessionStorage.setItem(
                'user', JSON.stringify(response.data.user)
            );
            navigate('/')
            setMessage(response.data.message);
            console.log('Logged-in User:', response.data.user);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Login failed.Please try again.'
            )
        }
    };

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    return (
        <section className="auth-section">
            <div className="auth-container">
                <h1>Welcome Back!</h1>
                <p>Login to your AutoCare account</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    {message && <p style={{ color: 'green' }}>{message}</p>}

                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <button type="submit" className="auth-button">
                        Login
                    </button>
                </form>

                <p className="auth-switch">
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </p>
            </div>
        </section>
    );
}

export default Login;
