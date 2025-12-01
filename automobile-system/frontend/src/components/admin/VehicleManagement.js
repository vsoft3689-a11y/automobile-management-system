import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import ImageModal from '../ImageModal';
import './VehicleManagement.css';

const VehicleManagement = () => {
  const [vehicles, setVehicles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [formData, setFormData] = useState({
    vehicleName: '',
    model: '',
    brand: '',
    manufacturingYear: '',
    price: '',
    image: null
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const response = await api.get('/vehicles/public/all');
      setVehicles(response.data);
    } catch (err) {
      setError('Failed to load vehicles');
    }
  };

  const handleChange = (e) => {
    if (e.target.name === 'image') {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('vehicleName', formData.vehicleName);
      formDataToSend.append('model', formData.model);
      formDataToSend.append('brand', formData.brand);
      formDataToSend.append('manufacturingYear', formData.manufacturingYear);
      formDataToSend.append('price', formData.price);
      if (formData.image) {
        formDataToSend.append('image', formData.image);
      }

      if (editingVehicle) {
        await api.put(`/admin/vehicles/${editingVehicle.id}`, formDataToSend);
        setSuccess('Vehicle updated successfully!');
      } else {
        await api.post('/admin/vehicles', formDataToSend);
        setSuccess('Vehicle added successfully!');
      }

      resetForm();
      fetchVehicles();
    } catch (err) {
      const errorMessage = err.response?.data?.message || 
                          err.response?.data?.error || 
                          'Operation failed. Please try again.';
      setError(errorMessage);
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (vehicle) => {
    setEditingVehicle(vehicle);
    setFormData({
      vehicleName: vehicle.vehicleName,
      model: vehicle.model,
      brand: vehicle.brand,
      manufacturingYear: vehicle.manufacturingYear,
      price: vehicle.price,
      image: null
    });
    setShowForm(true);
    setError('');
    setSuccess('');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) {
      return;
    }

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await api.delete(`/admin/vehicles/${id}`);
      setSuccess('Vehicle deleted successfully!');
      fetchVehicles();
    } catch (err) {
      const errorMessage = err.response?.data?.message || 
                          err.response?.data?.error || 
                          'Failed to delete vehicle. Please try again.';
      setError(errorMessage);
      console.error('Delete error:', err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      vehicleName: '',
      model: '',
      brand: '',
      manufacturingYear: '',
      price: '',
      image: null
    });
    setEditingVehicle(null);
    setShowForm(false);
    setError('');
  };

  return (
    <div className="vehicle-management">
      <div className="management-header">
        <h2>Vehicle Management</h2>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="btn btn-primary">
          Add New Vehicle
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && (
        <div className="card form-card">
          <h3>{editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Vehicle Name *</label>
              <input
                type="text"
                name="vehicleName"
                className="form-control"
                value={formData.vehicleName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Model *</label>
              <input
                type="text"
                name="model"
                className="form-control"
                value={formData.model}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Brand *</label>
              <input
                type="text"
                name="brand"
                className="form-control"
                value={formData.brand}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Manufacturing Year *</label>
              <input
                type="number"
                name="manufacturingYear"
                className="form-control"
                value={formData.manufacturingYear}
                onChange={handleChange}
                min="1900"
                max={new Date().getFullYear() + 1}
                required
              />
            </div>
            <div className="form-group">
              <label>Price *</label>
              <input
                type="number"
                name="price"
                className="form-control"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
              />
            </div>
            <div className="form-group">
              <label>Image (JPG only) {editingVehicle ? '(Optional)' : '*'}</label>
              <input
                type="file"
                name="image"
                className="form-control"
                accept=".jpg,.jpeg"
                onChange={handleChange}
                required={!editingVehicle}
              />
              <small className="form-text">Only JPG/JPEG files are allowed</small>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : editingVehicle ? 'Update' : 'Add Vehicle'}
              </button>
              <button type="button" onClick={resetForm} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="vehicles-table">
        <table className="table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Vehicle Name</th>
              <th>Brand</th>
              <th>Model</th>
              <th>Year</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center' }}>No vehicles found</td>
              </tr>
            ) : (
              vehicles.map((vehicle) => (
                <tr key={vehicle.id}>
                  <td>
                    {vehicle.imagePath ? (
                      <img
                        src={`http://localhost:8080/api/vehicles/public/images/${vehicle.imagePath}`}
                        alt={vehicle.vehicleName}
                        className="table-image"
                        onClick={() => setSelectedImage(`http://localhost:8080/api/vehicles/public/images/${vehicle.imagePath}`)}
                        style={{ cursor: 'pointer' }}
                      />
                    ) : (
                      <span>No Image</span>
                    )}
                  </td>
                  <td>{vehicle.vehicleName}</td>
                  <td>{vehicle.brand}</td>
                  <td>{vehicle.model}</td>
                  <td>{vehicle.manufacturingYear}</td>
                  <td>${vehicle.price.toLocaleString()}</td>
                  <td>
                    <button onClick={() => handleEdit(vehicle)} className="btn btn-secondary btn-sm">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(vehicle.id)} className="btn btn-danger btn-sm">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <ImageModal 
        imageUrl={selectedImage} 
        onClose={() => setSelectedImage(null)} 
      />
    </div>
  );
};

export default VehicleManagement;

