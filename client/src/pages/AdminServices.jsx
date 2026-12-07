import { useEffect, useState } from 'react';
import API from '../api/axios';

function AdminServices() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const initialForm = {
        name: '',
        description: '',
        category: '',
        price: '',
        duration: '',
        image: ''
    };

    const [formData, setFormData] = useState(initialForm);
    const [showForm, setShowForm] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await API.get('/services?limit=50');
                setServices(response.data.services);
            } catch (error) {
                setError('Failed to load services.');
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);
    const handleAddService = async (e) => {
        e.preventDefault();

        try {
            const token = sessionStorage.getItem('token');

            const response = await API.post('/services', formData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setServices((prev) => [...prev, response.data.service]);
            setFormData(initialForm);
            setShowForm(false);
            setMessage('Service added successfully!');

        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Failed to add service.'
            );
        }
    };

    if (loading) return <p>Loading services...</p>;

    return (

        <div className="admin-services">
            <h1>Service Management</h1>
            <button onClick={() => setShowForm(!showForm)}>
                {showForm ? 'Close Form' : '+ Add New Service'}
            </button>

            {message && <p>{message}</p>}

            {showForm && (
                <form onSubmit={handleAddService} className="add-service-form">

                    <h2>Add New Service</h2>

                    <input
                        type="text"
                        placeholder="Service Name"
                        value={formData.name}
                        onChange={(e) => setFormData({
                            ...formData,
                            name: e.target.value
                        })}
                        required
                    />

                    <textarea
                        placeholder="Service Description"
                        value={formData.description}
                        onChange={(e) => setFormData({
                            ...formData,
                            description: e.target.value
                        })}
                        required
                    />

                    <select
                        value={formData.category}
                        onChange={(e) => setFormData({
                            ...formData,
                            category: e.target.value
                        })}
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Periodic Service">Periodic Service</option>
                        <option value="Engine Oil Change">Engine Oil Change</option>
                        <option value="Brake Service">Brake Service</option>
                        <option value="AC Service">AC Service</option>
                        <option value="ppf">PPF</option>
                        <option value="Ceramic Coating">Ceramic Coating</option>
                        <option value="Car Wrapping">Car Wrapping</option>
                        <option value="Car Painting">Car Painting</option>
                        <option value="Alloy Upgrade">Alloy Upgrade</option>
                        <option value="Interior Detailing">Interior Detailing</option>
                        <option value="Exterior Detailing">Exterior Detailing</option>
                    </select>

                    <input
                        type="number"
                        placeholder="Price (₹)"
                        min="0"
                        value={formData.price}
                        onChange={(e) => setFormData({
                            ...formData,
                            price: e.target.value
                        })}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Duration (Days)"
                        min="1"
                        value={formData.duration}
                        onChange={(e) => setFormData({
                            ...formData,
                            duration: e.target.value
                        })}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Image URL (Optional)"
                        value={formData.image}
                        onChange={(e) => setFormData({
                            ...formData,
                            image: e.target.value
                        })}
                    />

                    <button type="submit">Save Service</button>
                </form>
            )}

            {error && <p>{error}</p>}

            <h2>All Services ({services.length})</h2>

            {services.map((service) => (
                <div key={service._id} className="admin-service-card">
                    <h3>{service.name}</h3>
                    <p>Category: {service.category}</p>
                    <p>Price: ₹{service.price}</p>
                    <p>Duration: {service.duration} days</p>
                </div>
            ))}
        </div>
    );
}

export default AdminServices;