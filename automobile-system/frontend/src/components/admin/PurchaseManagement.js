import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import './PurchaseManagement.css';

const PurchaseManagement = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [selectedPurchase, setSelectedPurchase] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [replyLoading, setReplyLoading] = useState(false);

  useEffect(() => {
    fetchPurchases();
  }, []);

  const fetchPurchases = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/purchases/all');
      setPurchases(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load purchase requests');
    } finally {
      setLoading(false);
    }
  };

  const handleReplyClick = (purchase) => {
    setSelectedPurchase(purchase);
    setReplyMessage('');
    setShowReplyForm(true);
    setError('');
    setSuccess('');
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setReplyLoading(true);

    try {
      await api.post(`/admin/purchases/${selectedPurchase.id}/reply`, {
        replyMessage: replyMessage
      });
      setSuccess('Reply sent successfully!');
      setShowReplyForm(false);
      setReplyMessage('');
      fetchPurchases();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to send reply');
    } finally {
      setReplyLoading(false);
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
    <div className="purchase-management">
      <div className="management-header">
        <h2>Vehicle Purchase Requests</h2>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showReplyForm && selectedPurchase && (
        <div className="card form-card">
          <h3>Reply to Purchase Request</h3>
          <form onSubmit={handleReplySubmit}>
            <div className="form-group">
              <label>Customer</label>
              <input
                type="text"
                className="form-control"
                value={`${selectedPurchase.name} (${selectedPurchase.email})`}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Vehicle</label>
              <input
                type="text"
                className="form-control"
                value={`${selectedPurchase.vehicle?.brand} ${selectedPurchase.vehicle?.vehicleName}`}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Price</label>
              <input
                type="text"
                className="form-control"
                value={`$${selectedPurchase.vehicle?.price?.toLocaleString()}`}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Reply Message *</label>
              <textarea
                name="replyMessage"
                className="form-control"
                rows="5"
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                required
                placeholder="Enter your reply message to the customer..."
              ></textarea>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={replyLoading}>
                {replyLoading ? 'Sending...' : 'Send Reply'}
              </button>
              <button type="button" onClick={() => setShowReplyForm(false)} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="card">Loading purchase requests...</div>
      ) : purchases.length === 0 ? (
        <div className="card">No purchase requests found</div>
      ) : (
        <div className="purchases-table">
          <table className="table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Vehicle</th>
                <th>Price</th>
                <th>Request Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map((purchase) => (
                <tr key={purchase.id}>
                  <td>{purchase.name}</td>
                  <td>{purchase.email}</td>
                  <td>{purchase.vehicle?.vehicleName}</td>
                  <td>${purchase.vehicle?.price?.toLocaleString()}</td>
                  <td>{formatDateTime(purchase.purchaseDate)}</td>
                  <td>{getStatusBadge(purchase.status)}</td>
                  <td>
                    <button
                      onClick={() => handleReplyClick(purchase)}
                      className="btn btn-primary btn-sm"
                    >
                      Reply
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PurchaseManagement;

