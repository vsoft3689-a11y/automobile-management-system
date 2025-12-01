import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import VehicleManagement from '../components/admin/VehicleManagement';
import TestDriveManagement from '../components/admin/TestDriveManagement';
import ContactManagement from '../components/admin/ContactManagement';
import PurchaseManagement from '../components/admin/PurchaseManagement';
import './Dashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('vehicles');

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
        </div>
        <div className="dashboard-tabs">
          <button
            className={`tab-button ${activeTab === 'vehicles' ? 'active' : ''}`}
            onClick={() => setActiveTab('vehicles')}
          >
            Vehicle Management
          </button>
          <button
            className={`tab-button ${activeTab === 'test-drives' ? 'active' : ''}`}
            onClick={() => setActiveTab('test-drives')}
          >
            Test Drive Requests
          </button>
          <button
            className={`tab-button ${activeTab === 'contacts' ? 'active' : ''}`}
            onClick={() => setActiveTab('contacts')}
          >
            Contact Messages
          </button>
          <button
            className={`tab-button ${activeTab === 'purchases' ? 'active' : ''}`}
            onClick={() => setActiveTab('purchases')}
          >
            Purchase Requests
          </button>
        </div>
        <div className="dashboard-content">
          {activeTab === 'vehicles' && <VehicleManagement />}
          {activeTab === 'test-drives' && <TestDriveManagement />}
          {activeTab === 'contacts' && <ContactManagement />}
          {activeTab === 'purchases' && <PurchaseManagement />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

