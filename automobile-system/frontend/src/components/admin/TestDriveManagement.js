import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import './TestDriveManagement.css';

const TestDriveManagement = () => {
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showApproveForm, setShowApproveForm] = useState(false);
  const [approveData, setApproveData] = useState({
    approvedDateTime: '',
    approvedDay: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await api.get('/admin/test-drive/all');
      setRequests(response.data);
    } catch (err) {
      setError('Failed to load test drive requests');
    }
  };

  const handleApproveClick = (request) => {
    setSelectedRequest(request);
    setApproveData({
      approvedDateTime: '',
      approvedDay: ''
    });
    setShowApproveForm(true);
    setError('');
  };

  const handleApproveSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post(`/admin/test-drive/${selectedRequest.id}/approve`, {
        approvedDateTime: approveData.approvedDateTime,
        approvedDay: approveData.approvedDay
      });
      setSuccess('Test drive request approved successfully!');
      setShowApproveForm(false);
      fetchRequests();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to approve request');
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptTestDrive = async (requestId) => {
    if (!window.confirm('Accept this test drive after payment completion?')) {
      return;
    }

    try {
      await api.post(`/admin/test-drive/${requestId}/accept`);
      setSuccess('Test drive accepted successfully!');
      fetchRequests();
    } catch (err) {
      setError('Failed to accept test drive');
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
    <div className="test-drive-management">
      <div className="management-header">
        <h2>Test Drive Requests</h2>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showApproveForm && selectedRequest && (
        <div className="card form-card">
          <h3>Approve Test Drive Request</h3>
          <form onSubmit={handleApproveSubmit}>
            <div className="form-group">
              <label>Vehicle</label>
              <input
                type="text"
                className="form-control"
                value={`${selectedRequest.vehicle?.brand} ${selectedRequest.vehicle?.vehicleName}`}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Customer Name</label>
              <input
                type="text"
                className="form-control"
                value={selectedRequest.name}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Customer Email</label>
              <input
                type="text"
                className="form-control"
                value={selectedRequest.email}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Requested Date</label>
              <input
                type="text"
                className="form-control"
                value={new Date(selectedRequest.selectedDate).toLocaleDateString()}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Approved Date & Time *</label>
              <input
                type="datetime-local"
                name="approvedDateTime"
                className="form-control"
                value={approveData.approvedDateTime}
                onChange={(e) => setApproveData({ ...approveData, approvedDateTime: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Day *</label>
              <select
                name="approvedDay"
                className="form-control"
                value={approveData.approvedDay}
                onChange={(e) => setApproveData({ ...approveData, approvedDay: e.target.value })}
                required
              >
                <option value="">Select Day</option>
                <option value="MONDAY">Monday</option>
                <option value="TUESDAY">Tuesday</option>
                <option value="WEDNESDAY">Wednesday</option>
                <option value="THURSDAY">Thursday</option>
                <option value="FRIDAY">Friday</option>
                <option value="SATURDAY">Saturday</option>
                <option value="SUNDAY">Sunday</option>
              </select>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-success" disabled={loading}>
                {loading ? 'Approving...' : 'Approve Request'}
              </button>
              <button type="button" onClick={() => setShowApproveForm(false)} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="requests-table">
        <table className="table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Email</th>
              <th>Vehicle</th>
              <th>Requested Date</th>
              <th>Approved Date/Time</th>
              <th>Day</th>
              <th>Status</th>
              <th>Payment</th>
            </tr>
          </thead>
          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center' }}>No test drive requests found</td>
              </tr>
            ) : (
              requests.map((request) => (
                <tr key={request.id}>
                  <td>{request.name}</td>
                  <td>{request.email}</td>
                  <td>{request.vehicle?.vehicleName}</td>
                  <td>{new Date(request.selectedDate).toLocaleDateString()}</td>
                  <td>{formatDateTime(request.approvedDateTime)}</td>
                  <td>{request.approvedDay || 'N/A'}</td>
                  <td>{getStatusBadge(request.status)}</td>
                  <td>{request.paymentCompleted ? '✓ Completed' : '✗ Pending'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TestDriveManagement;

