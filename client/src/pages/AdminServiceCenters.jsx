import React, { useState, useEffect } from 'react';
import API from '../api/axios';


function AdminServiceCenters() {
    const emptyFormData = {
        name: '',
        providerType: '',
        description: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        phone: '',
        services: '',
        longitude: '',
        latitude: ''
    };
    const [centers, setCenters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        providerType: '',
        description: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        phone: '',
        services: '',
        longitude: '',
        latitude: '',
    });
    const [editingId, setEditingId] = useState(null);

    const handleEditCenter = (center) => {
        setEditingId(center._id);

        setFormData({
            name: center.name,
            providerType: center.providerType,
            description: center.description,
            address: center.address,
            city: center.city,
            state: center.state,
            pincode: center.pincode,
            phone: center.phone,
            services: center.services.join(','),
            longitude: center.location.coordinates[0],
            latitude: center.location.coordinates[1],
        });
        setShowForm(true);
    }
    const handleUpdateCenter = async (e) => {
        e.preventDefault();

        const token = sessionStorage.getItem('token');
        try {
            const response = await API.put(
                `/service-centers/${editingId}`,
                {
                    name: formData.name,
                    providerType: formData.providerType,
                    description: formData.description,
                    address: formData.address,
                    city: formData.city,
                    state: formData.state,
                    pincode: formData.pincode,
                    phone: formData.phone,
                    services: formData.services
                        .split(',')
                        .map(service => service.trim())
                        .filter(Boolean),
                    location: {
                        type: 'Point',
                        coordinates: [
                            Number(formData.longitude),
                            Number(formData.latitude)
                        ]
                    }
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCenters(prevCenters =>
                prevCenters.map(center =>
                    center._id === editingId
                        ? response.data.serviceCenter
                        : center
                )
            );

            setEditingId(null);
            setShowForm(false);

            alert('Service centre updated successfully!');

        } catch (error) {
            console.error('Update Service Centre Error:', error);
            alert(error.response?.data?.message || 'Failed to update service centre');
        }


    };

    const handleToggleStatus = async (centerId) => {
        const token = sessionStorage.getItem('token');

        try {
            const response = await API.patch(`/service-centers/${centerId}/status`, {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setCenters((prevCenters) =>
                prevCenters.map((center) =>
                    center._id === centerId
                        ? response.data.serviceCenter
                        : center
                )
            );

            alert(response.data.message);

        } catch (error) {
            console.error('Toggle Status Error:', error);
            alert(
                error.response?.data?.message ||
                'Failed to update service centre status'
            );
        }
    };
    const handleAddCenter = async (e) => {
        e.preventDefault();
        const token = sessionStorage.getItem('token');
        try {
            const response = await API.post('/service-centers', {
                name: formData.name,
                providerType: formData.providerType,
                description: formData.description,
                address: formData.address,
                city: formData.city,
                state: formData.state,
                pincode: formData.pincode,
                phone: formData.phone,
                services: formData.services
                    .split(',')
                    .map(services => services.trim())
                    .filter(Boolean),
                location: {
                    type: 'Point',
                    coordinates: [
                        Number(formData.longitude),
                        Number(formData.latitude)
                    ]
                }
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setCenters((prevCenters) => [
                ...prevCenters,
                response.data.serviceCenter
            ]);

            setShowForm(false);

            setFormData({
                name: '',
                providerType: '',
                description: '',
                address: '',
                city: '',
                state: '',
                pincode: '',
                phone: '',
                services: '',
                longitude: '',
                latitude: ''
            });

            alert('Service centre added successfully!');
        } catch (error) {
            console.error('Add Service Centre Error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to add service centre'
            );
        }
    }

    useEffect(() => {
        const fetchCenters = async () => {
            try {
                const response = await API.get('/service-centers/admin', {
                    headers: {
                        Authorization: `Bearer ${sessionStorage.getItem('token')}`
                    }
                });
                setCenters(response.data.serviceCenters);
            } catch (error) {
                console.log('Error fetching service center:', error);
                setError('Failed to fetch service centers')
            } finally {
                setLoading(false);
            }
        };
        fetchCenters();
    }, []);
    if (loading)
        return
    <h2>Loading service centres...</h2>

    return (

        <div className="admin-service-centers">
            <h1>Service Centre Management</h1>
            <button onClick={() => {
                setFormData({ ...emptyFormData });
                setEditingId(null);
                setShowForm(!showForm);
            }}>
                {showForm ? 'Close Form' : '+ Add Service Centre'}
            </button>

            {error && <p>{error}</p>}

            <h2>All Service Centres ({centers.length})</h2>
            {showForm && (
                <form
                    className="add-center-form"
                    onSubmit={editingId ? handleUpdateCenter : handleAddCenter}>
                    <h2>{editingId ? 'Edit Service Centre' : 'Add New Service Centre'}</h2>
                    <input type='text' placeholder='Service Centre Name' value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />

                    <select
                        value={formData.providerType}
                        onChange={(e) => setFormData({
                            ...formData,
                            providerType: e.target.value
                        })}
                        required >
                        <option value="">Select Provider Type</option>
                        <option value="general">General Service</option>
                        <option value="detailing">Detailing</option>
                    </select>

                    <textarea placeholder="Description" value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                    <input type='text' placeholder='Address' value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })} required />
                    <input type='text' placeholder='City' value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })} required />
                    <input type='text' placeholder='State' value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })} required />
                    <input type='text' placeholder='PIN Code' value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })} required />
                    <input type='tel' placeholder='Phone Number' value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />


                    <input type='text' placeholder='Service (comma separated)' value={formData.services}
                        onChange={(e) => setFormData({ ...formData, services: e.target.value })} required />
                    <input type='number' step="any" placeholder='Logitude' value={formData.longitude}
                        onChange={(e) => setFormData({ ...formData, longitude: e.target.value })} required />
                    <input type='number' step="any" placeholder='Latitude' value={formData.latitude}
                        onChange={(e) => setFormData({ ...formData, latitude: e.target.value })} required />

                    <button type='submit'>Save Service Centre</button>
                </form>
            )}

            {centers.map((center) => (
                <div key={center._id} className="admin-center-card">
                    <h3>{center.name}</h3>
                    <p>Type: {center.providerType}</p>
                    <p>Address: {center.address}, {center.city}</p>
                    <p>Phone: {center.phone}</p>
                    <p>Services: {center.services.join(', ')}</p>
                    <p>Status: {center.isActive ? 'Active' : 'Inactive'}</p>
                    {editingId === center._id && (
                        <form
                            className="add-center-form"
                            onSubmit={handleUpdateCenter}
                        >
                            <h3>Edit {center.name}</h3>

                            <input
                                type="text"
                                placeholder="Service Centre Name"
                                value={formData.name}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    name: e.target.value
                                })}
                                required
                            />

                            <select
                                value={formData.providerType}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    providerType: e.target.value
                                })}
                                required
                            >
                                <option value="">Select Provider Type</option>
                                <option value="general">General Service</option>
                                <option value="detailing">Detailing</option>
                            </select>

                            <textarea
                                placeholder="Description"
                                value={formData.description}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    description: e.target.value
                                })}
                            />

                            <input
                                placeholder="Address"
                                value={formData.address}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    address: e.target.value
                                })}
                                required
                            />

                            <input
                                placeholder="City"
                                value={formData.city}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    city: e.target.value
                                })}
                                required
                            />

                            <input
                                placeholder="State"
                                value={formData.state}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    state: e.target.value
                                })}
                                required
                            />

                            <input
                                placeholder="PIN Code"
                                value={formData.pincode}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    pincode: e.target.value
                                })}
                                required
                            />

                            <input
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    phone: e.target.value
                                })}
                                required
                            />

                            <input
                                placeholder="Services (comma separated)"
                                value={formData.services}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    services: e.target.value
                                })}
                                required
                            />

                            <input
                                type="number"
                                step="any"
                                placeholder="Longitude"
                                value={formData.longitude}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    longitude: e.target.value
                                })}
                                required
                            />

                            <input
                                type="number"
                                step="any"
                                placeholder="Latitude"
                                value={formData.latitude}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    latitude: e.target.value
                                })}
                                required
                            />

                            <button type="submit">Update Service Centre</button>

                            <button
                                type="button"
                                onClick={() => setEditingId(null)}
                            >
                                Cancel
                            </button>
                        </form>
                    )}
                    <button onClick={() => handleEditCenter(center)}>
                        Edit
                    </button>
                    <button onClick={() => handleToggleStatus(center._id)}>
                        {center.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                </div>
            ))}
        </div>
    );
}

export default AdminServiceCenters;