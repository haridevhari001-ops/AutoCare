import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react';
import API from '../api/axios';


function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');

        try {
            const response = await API.post('/auth/register', formData);

            setMessage(response.data.message || 'Registration successful!');

            setFormData({
                name: '',
                email: '',
                password: ''
            });

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Registration failed. Please try again.'
            );
        }
    };
    return (
        <section className='auth-section'>
            <div className='auth-container'>
                <h1>Create Account</h1>
                <p>Join AutoCare Today..</p>

                <form onSubmit={handleSubmit}>
                    <div className='form-group'>
                        <lable>Full Name</lable>
                        <input type='text' name="name"
                            placeholder='Enter Your Name'
                            value={formData.name}
                            onChange={handleChange}
                            required />
                    </div>
                    <div className='form-group'>
                        <label>Email Address</label>
                        <input type='email' name="email"
                            placeholder='Enter your email.'
                            value={formData.email}
                            onChange={handleChange}
                            required />
                    </div>
                    <div className='form-group'>
                        <label>Password</label>
                        <input type='password' name="password"
                            placeholder='Enter your password.'
                            value={formData.password}
                            onChange={handleChange}
                            required />
                    </div>
                    {message && <p style={{ color: 'green' }}>{message}</p>}
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <button type='submit' className='auth-button'>
                        Register
                    </button>
                </form>
                <p className='auth-switch'>
                    Already have an account?
                    <Link to='/login'>Login</Link>
                </p>
            </div>
        </section>
    )
}

export default Register