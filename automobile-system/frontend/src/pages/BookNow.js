import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Payment.css';

const BookNow = () => {
  const { vehicleId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState(null);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [purchaseId, setPurchaseId] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchVehicle();
  }, [vehicleId]);

  const fetchVehicle = async () => {
    try {
      const response = await api.get('/vehicles/public/all');
      const foundVehicle = response.data.find(v => v.id === parseInt(vehicleId));
      if (foundVehicle) {
        setVehicle(foundVehicle);
        // Create purchase record
        const purchaseResponse = await api.post('/user/vehicle/purchase', {
          vehicleId: parseInt(vehicleId),
          userId: user.userId,
          name: user.name,
          email: user.email
        });
        setPurchaseId(purchaseResponse.data.purchaseId);
      } else {
        setError('Vehicle not found');
      }
    } catch (err) {
      setError('Failed to load vehicle details');
    }
  };

  const handleChange = (e) => {
    let value = e.target.value;
    
    if (e.target.name === 'cardNumber') {
      value = value.replace(/\D/g, '').slice(0, 16);
      value = value.replace(/(.{4})/g, '$1 ').trim();
    } else if (e.target.name === 'expiryDate') {
      value = value.replace(/\D/g, '').slice(0, 4);
      if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2);
      }
    } else if (e.target.name === 'cvv') {
      value = value.replace(/\D/g, '').slice(0, 3);
    }
    
    setFormData({ ...formData, [e.target.name]: value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.cardNumber.replace(/\s/g, '').length !== 16) {
      setError('Please enter a valid 16-digit card number');
      return;
    }
    if (formData.expiryDate.length !== 5) {
      setError('Please enter a valid expiry date (MM/YY)');
      return;
    }
    if (formData.cvv.length !== 3) {
      setError('Please enter a valid CVV');
      return;
    }
    if (!formData.cardHolder.trim()) {
      setError('Please enter card holder name');
      return;
    }

    setLoading(true);

    try {
      await api.post(`/user/vehicle/purchase/${purchaseId}/payment`);
      alert('Payment completed successfully! You will receive a confirmation email with purchase details.');
      navigate('/user');
    } catch (err) {
      setError(err.response?.data?.error || 'Payment failed. Please try again.');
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

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="payment-container">
          <div className="payment-summary">
            <h2>Book Now - Payment</h2>
            <div className="summary-card">
              <h3>{vehicle.vehicleName}</h3>
              <p><strong>Brand:</strong> {vehicle.brand}</p>
              <p><strong>Model:</strong> {vehicle.model}</p>
              <p><strong>Year:</strong> {vehicle.manufacturingYear}</p>
              <div className="amount">
                <strong>Amount: ${vehicle.price.toLocaleString()}</strong>
              </div>
            </div>
          </div>

          <div className="payment-form-card">
            <h2>Payment Details</h2>
            <p className="payment-note">This is a dummy payment gateway for demonstration purposes.</p>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Card Number</label>
                <input
                  type="text"
                  name="cardNumber"
                  className="form-control"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                  required
                />
              </div>
              <div className="form-group">
                <label>Card Holder Name</label>
                <input
                  type="text"
                  name="cardHolder"
                  className="form-control"
                  value={formData.cardHolder}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    name="expiryDate"
                    className="form-control"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    maxLength="5"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="text"
                    name="cvv"
                    className="form-control"
                    value={formData.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    maxLength="3"
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-success" disabled={loading} style={{ width: '100%' }}>
                {loading ? 'Processing...' : 'Complete Payment'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookNow;

