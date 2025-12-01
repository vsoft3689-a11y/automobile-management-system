import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ImageModal from '../components/ImageModal';
import api from '../services/api';
import './VehicleList.css';

const VehicleList = () => {
  const [vehicles, setVehicles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const response = await api.get('/vehicles/public/all');
      setVehicles(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load vehicles. Please try again.');
      console.error('Error fetching vehicles:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchVehicles();
      return;
    }
    
    try {
      setLoading(true);
      const response = await api.get(`/vehicles/public/search?keyword=${encodeURIComponent(searchTerm)}`);
      setVehicles(response.data);
      setError('');
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error('Error searching vehicles:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1>Our Vehicles</h1>
        </div>
        
        <div className="search-section">
          <div className="search-box">
            <input
              type="text"
              className="form-control"
              placeholder="Search vehicles by name, model, or brand..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={handleSearch} className="btn btn-primary">Search</button>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="card">Loading vehicles...</div>
        ) : (
          <div className="vehicles-grid">
            {vehicles.length === 0 ? (
              <div className="card">
                <p>No vehicles found. Please try a different search term.</p>
              </div>
            ) : (
              vehicles.map((vehicle) => (
                <div key={vehicle.id} className="vehicle-card">
                  {vehicle.imagePath && (
                    <img
                      src={`http://localhost:8080/api/vehicles/public/images/${vehicle.imagePath}`}
                      alt={vehicle.vehicleName}
                      className="vehicle-image"
                      onClick={() => setSelectedImage(`http://localhost:8080/api/vehicles/public/images/${vehicle.imagePath}`)}
                      style={{ cursor: 'pointer' }}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                      }}
                    />
                  )}
                  <div className="vehicle-info">
                    <h3>{vehicle.vehicleName}</h3>
                    <p><strong>Brand:</strong> {vehicle.brand}</p>
                    <p><strong>Model:</strong> {vehicle.model}</p>
                    <p><strong>Year:</strong> {vehicle.manufacturingYear}</p>
                    <p><strong>Price:</strong> ${vehicle.price.toLocaleString()}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
                      <Link
                        to={`/test-drive/${vehicle.id}`}
                        className="btn btn-primary"
                        style={{ width: '100%' }}
                      >
                        Book Test Drive
                      </Link>
                      <Link
                        to={`/purchase/${vehicle.id}`}
                        className="btn btn-success"
                        style={{ width: '100%' }}
                      >
                        Purchase Vehicle
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      <ImageModal 
        imageUrl={selectedImage} 
        onClose={() => setSelectedImage(null)} 
      />
    </div>
  );
};

export default VehicleList;

