import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import './ContactManagement.css';

const ContactManagement = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [replyData, setReplyData] = useState({ subject: '', message: '' });
  const [success, setSuccess] = useState('');
  const [replyLoading, setReplyLoading] = useState(false);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/contacts/all');
      setContacts(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await api.put(`/admin/contacts/${id}/read`);
      fetchContacts();
    } catch (err) {
      setError('Failed to mark as read');
    }
  };

  const handleReplyClick = (contact) => {
    setSelectedContact(contact);
    setReplyData({
      subject: `Re: ${contact.subject}`,
      message: ''
    });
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
      await api.post('/admin/contacts/reply', {
        toEmail: selectedContact.email,
        subject: replyData.subject,
        message: replyData.message
      });
      setSuccess('Reply sent successfully!');
      setShowReplyForm(false);
      setReplyData({ subject: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to send reply');
    } finally {
      setReplyLoading(false);
    }
  };

  const formatDateTime = (dateTime) => {
    if (!dateTime) return 'N/A';
    return new Date(dateTime).toLocaleString();
  };

  return (
    <div className="contact-management">
      <div className="management-header">
        <h2>Contact Messages</h2>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showReplyForm && selectedContact && (
        <div className="card form-card">
          <h3>Reply to {selectedContact.name}</h3>
          <form onSubmit={handleReplySubmit}>
            <div className="form-group">
              <label>To</label>
              <input
                type="email"
                className="form-control"
                value={selectedContact.email}
                disabled
              />
            </div>
            <div className="form-group">
              <label>Subject *</label>
              <input
                type="text"
                name="subject"
                className="form-control"
                value={replyData.subject}
                onChange={(e) => setReplyData({ ...replyData, subject: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Message *</label>
              <textarea
                name="message"
                className="form-control"
                rows="5"
                value={replyData.message}
                onChange={(e) => setReplyData({ ...replyData, message: e.target.value })}
                required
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
        <div className="card">Loading contacts...</div>
      ) : contacts.length === 0 ? (
        <div className="card">No contact messages found</div>
      ) : (
        <div className="contacts-list">
          {contacts.map((contact) => (
            <div key={contact.id} className={`contact-card ${!contact.isRead ? 'unread' : ''}`}>
              <div className="contact-header">
                <div>
                  <h3>{contact.subject}</h3>
                  <p className="contact-meta">
                    <strong>From:</strong> {contact.name} ({contact.email}) | 
                    <strong> Date:</strong> {formatDateTime(contact.createdAt)}
                  </p>
                </div>
                <div className="contact-actions">
                  <button
                    onClick={() => handleReplyClick(contact)}
                    className="btn btn-primary btn-sm"
                  >
                    Reply
                  </button>
                  {!contact.isRead && (
                    <button
                      onClick={() => handleMarkAsRead(contact.id)}
                      className="btn btn-secondary btn-sm"
                    >
                      Mark as Read
                    </button>
                  )}
                  {!contact.isRead && <span className="unread-badge">New</span>}
                </div>
              </div>
              <div className="contact-message">
                <p>{contact.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContactManagement;

