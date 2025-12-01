import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './PurchaseDetails.css';

const PurchaseDetails = () => {
  const { user } = useAuth();
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      fetchPurchases();
    }
  }, [user]);

  const fetchPurchases = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/user/purchases/my-purchases?userId=${user.userId}`);
      setPurchases(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load purchase details');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      PENDING: { class: 'status-pending', text: 'Pending' },
      APPROVED: { class: 'status-approved', text: 'Approved' },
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
    <div className="purchase-details">
      <div className="details-header">
        <h2>My Purchase Requests</h2>
        <p>View all your vehicle purchase requests and admin replies</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card">Loading purchase details...</div>
      ) : purchases.length === 0 ? (
        <div className="card">
          <p>No purchase requests found. Submit a purchase request to see it here.</p>
        </div>
      ) : (
        <div className="purchases-list">
          {purchases.map((purchase) => (
            <div key={purchase.id} className="purchase-card">
              <div className="purchase-header">
                <div>
                  <h3>Purchase Request #{purchase.id}</h3>
                  <p className="purchase-meta">
                    <strong>Request Date:</strong> {formatDateTime(purchase.purchaseDate)}
                  </p>
                </div>
                <div>{getStatusBadge(purchase.status)}</div>
              </div>

              <div className="purchase-info">
                <div className="info-section">
                  <h4>Vehicle Details</h4>
                  <div className="info-grid">
                    <div>
                      <strong>Vehicle:</strong> {purchase.vehicle?.brand} {purchase.vehicle?.vehicleName}
                    </div>
                    <div>
                      <strong>Model:</strong> {purchase.vehicle?.model}
                    </div>
                    <div>
                      <strong>Year:</strong> {purchase.vehicle?.manufacturingYear}
                    </div>
                    <div>
                      <strong>Price:</strong> ${purchase.vehicle?.price?.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="info-section">
                  <h4>Your Information</h4>
                  <div className="info-grid">
                    <div>
                      <strong>Name:</strong> {purchase.name}
                    </div>
                    <div>
                      <strong>Email:</strong> {purchase.email}
                    </div>
                  </div>
                </div>

                {purchase.adminReply && (
                  <div className="info-section admin-reply-section">
                    <h4>Admin Reply</h4>
                    <div className="admin-reply-box">
                      <p>{purchase.adminReply}</p>
                      <p className="reply-date">
                        <small>Replied on: {formatDateTime(purchase.purchaseDate)}</small>
                      </p>
                    </div>
                  </div>
                )}

                {!purchase.adminReply && (
                  <div className="info-section">
                    <div className="waiting-message">
                      <p>⏳ Waiting for admin response...</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PurchaseDetails;

