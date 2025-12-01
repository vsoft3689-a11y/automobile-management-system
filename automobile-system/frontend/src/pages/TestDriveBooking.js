import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import './TestDriveBooking.css';

const TestDriveBooking = () => {
  const { vehicleId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState(null);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    selectedDate: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchVehicle();
  }, [vehicleId]);

  const fetchVehicle = async () => {
    try {
      const response = await api.get(`/vehicles/public/all`);
      const foundVehicle = response.data.find(v => v.id === parseInt(vehicleId));
      if (foundVehicle) {
        setVehicle(foundVehicle);
      } else {
        setError('Vehicle not found');
      }
    } catch (err) {
      setError('Failed to load vehicle details');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.selectedDate) {
      setError('Please select a date');
      return;
    }

    const selectedDate = new Date(formData.selectedDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      setError('Please select a future date');
      return;
    }

    setLoading(true);

    try {
      const params = new URLSearchParams();
      params.append('vehicleId', vehicleId);
      params.append('userId', user.userId);
      params.append('name', formData.name);
      params.append('email', formData.email);
      params.append('selectedDate', formData.selectedDate);
      params.append('directBooking', 'false'); // No payment required for test drive

      const response = await api.post(`/test-drive/public/request?${params.toString()}`);
      
      setSuccess('Test drive request submitted successfully! Admin will review and contact you soon.');
      setTimeout(() => {
        navigate('/test-drive-status');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit test drive request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!vehicle) {
    return (
      <div>
        <Navbar />
        <div className="container">
          <div className="card">{error || 'Loading...'}</div>
        </div>
      </div>
    );
  }

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="booking-container">
          <div className="vehicle-preview">
            <h2>Vehicle Details</h2>
            {vehicle.imagePath && (
              <img
                src={`http://localhost:8080/api/vehicles/public/images/${vehicle.imagePath}`}
                alt={vehicle.vehicleName}
                className="preview-image"
              />
            )}
            <div className="preview-info">
              <h3>{vehicle.vehicleName}</h3>
              <p><strong>Brand:</strong> {vehicle.brand}</p>
              <p><strong>Model:</strong> {vehicle.model}</p>
              <p><strong>Year:</strong> {vehicle.manufacturingYear}</p>
              <p><strong>Price:</strong> ${vehicle.price.toLocaleString()}</p>
            </div>
          </div>

          <div className="booking-form-card">
            <h2>Test Drive Booking</h2>
            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  minLength="2"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Select Date</label>
                <input
                  type="date"
                  name="selectedDate"
                  className="form-control"
                  value={formData.selectedDate}
                  onChange={handleChange}
                  min={minDate}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestDriveBooking;

