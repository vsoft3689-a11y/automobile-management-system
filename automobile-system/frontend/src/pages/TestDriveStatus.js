import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import './TestDriveStatus.css';

const TestDriveStatus = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      fetchRequests();
      // Refresh requests every 10 seconds to get updates from admin (silent refresh)
      const interval = setInterval(() => {
        fetchRequests(false); // Don't show loading spinner on refresh
      }, 10000);
      
      return () => clearInterval(interval);
    }
  }, [user]);

  const fetchRequests = async (showLoading = true) => {
    try {
      if (showLoading) {
        setLoading(true);
      }
      const response = await api.get(`/user/test-drive/my-requests?userId=${user.userId}`);
      // Sort requests by creation date, newest first
      const sortedRequests = response.data.sort((a, b) => {
        const dateA = new Date(a.createdAt || a.selectedDate);
        const dateB = new Date(b.createdAt || b.selectedDate);
        return dateB - dateA;
      });
      setRequests(sortedRequests);
      setError('');
    } catch (err) {
      setError('Failed to load test drive requests');
      console.error('Error fetching requests:', err);
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      PENDING: { class: 'status-pending', text: 'Pending' },
      APPROVED: { class: 'status-approved', text: 'Approved' },
      PAYMENT_COMPLETED: { class: 'status-payment', text: 'Payment Completed' },
      TEST_DRIVE_ACCEPTED: { class: 'status-accepted', text: 'Test Drive Accepted' },
      REJECTED: { class: 'status-rejected', text: 'Rejected' }
    };
    const statusInfo = statusMap[status] || { class: 'status-pending', text: status };
    return <span className={`status-badge ${statusInfo.class}`}>{statusInfo.text}</span>;
  };

  const formatDateTime = (dateTime) => {
    if (!dateTime) return 'N/A';
    return new Date(dateTime).toLocaleString();
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1>My Test Drive Requests</h1>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="card">Loading requests...</div>
        ) : requests.length === 0 ? (
          <div className="card">
            <p>You have no test drive requests yet.</p>
            <Link to="/user" className="btn btn-primary" style={{ marginTop: '20px' }}>
              Browse Vehicles
            </Link>
          </div>
        ) : (
          <div className="requests-list">
            {requests.map((request) => (
              <div key={request.id} className="request-card">
                <div className="request-header">
                  <h3>{request.vehicle?.vehicleName}</h3>
                  {getStatusBadge(request.status)}
                </div>
                <div className="request-details">
                  {request.vehicle ? (
                    <>
                      <p><strong>Brand:</strong> {request.vehicle.brand}</p>
                      <p><strong>Model:</strong> {request.vehicle.model}</p>
                      <p><strong>Vehicle Name:</strong> {request.vehicle.vehicleName}</p>
                      <p><strong>Price:</strong> ${request.vehicle.price?.toLocaleString()}</p>
                    </>
                  ) : (
                    <p><strong>Vehicle ID:</strong> {request.vehicleId}</p>
                  )}
                  <p><strong>Requested Date:</strong> {new Date(request.selectedDate).toLocaleDateString()}</p>
                  {request.status === 'APPROVED' && request.approvedDateTime && (
                    <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#e8f5e9', borderRadius: '5px' }}>
                      <p><strong>✓ Approved Date & Time:</strong> {formatDateTime(request.approvedDateTime)}</p>
                      <p><strong>Day:</strong> {request.approvedDay || 'N/A'}</p>
                    </div>
                  )}
                </div>
                <div className="request-actions">
                  {request.status === 'PENDING' && (
                    <span className="info-text">⏳ Waiting for admin approval...</span>
                  )}
                  {request.status === 'APPROVED' && !request.paymentCompleted && (
                    <Link to={`/payment/${request.id}`} className="btn btn-success">
                      💳 Proceed to Payment
                    </Link>
                  )}
                  {request.status === 'APPROVED' && request.paymentCompleted && (
                    <span className="info-text">✅ Payment completed. Waiting for admin confirmation...</span>
                  )}
                  {request.status === 'PAYMENT_COMPLETED' && (
                    <span className="info-text">✅ Waiting for admin confirmation...</span>
                  )}
                  {request.status === 'TEST_DRIVE_ACCEPTED' && (
                    <span className="info-text success">✅ Test drive confirmed! Check your email for details.</span>
                  )}
                  {request.status === 'REJECTED' && (
                    <span className="info-text" style={{ color: '#d32f2f' }}>❌ Request has been rejected</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TestDriveStatus;

