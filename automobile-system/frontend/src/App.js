import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import VehicleList from './pages/VehicleList';
import TestDriveBooking from './pages/TestDriveBooking';
import TestDriveStatus from './pages/TestDriveStatus';
import Payment from './pages/Payment';
import PurchaseVehicle from './pages/PurchaseVehicle';
import BookNow from './pages/BookNow';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route
              path="/admin/*"
              element={
                <PrivateRoute role="ADMIN">
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/user/*"
              element={
                <PrivateRoute role="USER">
                  <UserDashboard />
                </PrivateRoute>
              }
            />
            <Route path="/vehicles" element={<VehicleList />} />
            <Route path="/test-drive/:vehicleId" element={<TestDriveBooking />} />
            <Route path="/test-drive-status" element={<TestDriveStatus />} />
            <Route path="/payment/:requestId" element={<Payment />} />
            <Route path="/purchase/:vehicleId" element={<PurchaseVehicle />} />
            <Route path="/book-now/:vehicleId" element={<BookNow />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

