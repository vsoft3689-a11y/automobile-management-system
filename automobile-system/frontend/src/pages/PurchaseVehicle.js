import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ImageModal from '../components/ImageModal';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import './TestDriveBooking.css';

const PurchaseVehicle = () => {
  const { vehicleId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: ''
  });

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
      } else {
        setError('Vehicle not found');
      }
    } catch (err) {
      setError('Failed to load vehicle details');
    }
  };

  const handleProceedToPayment = () => {
    setShowPaymentForm(true);
    setError('');
    setSuccess('');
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

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Validate payment form
    if (!formData.cardNumber || !formData.cardHolder || !formData.expiryDate || !formData.cvv) {
      setError('Please fill in all payment details');
      setLoading(false);
      return;
    }

    try {
      // First create purchase request
      const purchaseResponse = await api.post('/user/vehicle/purchase', {
        vehicleId: parseInt(vehicleId),
        userId: user.userId,
        name: user.name,
        email: user.email
      });

      // Then complete payment
      if (purchaseResponse.data.purchaseId) {
        await api.post(`/user/vehicle/purchase/${purchaseResponse.data.purchaseId}/payment`);
      }

      setSuccess('Payment completed successfully! Purchase request submitted. Admin will contact you via email.');
      setTimeout(() => {
        navigate('/user');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to process payment. Please try again.');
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
        <div className="booking-container">
          <div className="vehicle-preview">
            <h2>Vehicle Details</h2>
            {vehicle.imagePath && (
              <img
                src={`http://localhost:8080/api/vehicles/public/images/${vehicle.imagePath}`}
                alt={vehicle.vehicleName}
                className="preview-image"
                onClick={() => setSelectedImage(`http://localhost:8080/api/vehicles/public/images/${vehicle.imagePath}`)}
                style={{ cursor: 'pointer' }}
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

          {!showPaymentForm ? (
            <div className="booking-form-card">
              <h2>Order Vehicle</h2>
              {error && <div className="alert alert-error">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <p>Complete payment to place your order for this vehicle.</p>
              <div style={{ marginTop: '30px' }}>
                <p><strong>Vehicle Details:</strong></p>
                <p><strong>Name:</strong> {vehicle.vehicleName}</p>
                <p><strong>Brand:</strong> {vehicle.brand}</p>
                <p><strong>Model:</strong> {vehicle.model}</p>
                <p><strong>Price:</strong> ${vehicle.price.toLocaleString()}</p>
              </div>
              <div style={{ marginTop: '30px' }}>
                <button
                  onClick={handleProceedToPayment}
                  className="btn btn-success"
                  style={{ width: '100%' }}
                >
                  Proceed to Payment
                </button>
                <button
                  onClick={() => navigate('/user')}
                  className="btn btn-secondary"
                  style={{ width: '100%', marginTop: '10px' }}
                >
                  Back to Vehicles
                </button>
              </div>
            </div>
          ) : (
            <div className="booking-form-card">
              <h2>Payment Details</h2>
              {error && <div className="alert alert-error">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <p className="payment-note">This is a dummy payment gateway for demonstration purposes.</p>
              <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
                <p><strong>Total Amount:</strong> ${vehicle.price.toLocaleString()}</p>
                <p><strong>Vehicle:</strong> {vehicle.vehicleName}</p>
              </div>
              <form onSubmit={handlePaymentSubmit}>
                <div className="form-group">
                  <label>Card Number *</label>
                  <input
                    type="text"
                    name="cardNumber"
                    className="form-control"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    required
                    maxLength="19"
                  />
                </div>
                <div className="form-group">
                  <label>Card Holder Name *</label>
                  <input
                    type="text"
                    name="cardHolder"
                    className="form-control"
                    placeholder="John Doe"
                    value={formData.cardHolder}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Expiry Date (MM/YY) *</label>
                    <input
                      type="text"
                      name="expiryDate"
                      className="form-control"
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      required
                      maxLength="5"
                    />
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>CVV *</label>
                    <input
                      type="text"
                      name="cvv"
                      className="form-control"
                      placeholder="123"
                      value={formData.cvv}
                      onChange={handleChange}
                      required
                      maxLength="3"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn btn-success"
                  style={{ width: '100%', marginTop: '20px' }}
                  disabled={loading}
                >
                  {loading ? 'Processing Payment...' : 'Complete Payment'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowPaymentForm(false)}
                  className="btn btn-secondary"
                  style={{ width: '100%', marginTop: '10px' }}
                  disabled={loading}
                >
                  Back
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
      <ImageModal 
        imageUrl={selectedImage} 
        onClose={() => setSelectedImage(null)} 
      />
    </div>
  );
};

export default PurchaseVehicle;

