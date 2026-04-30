import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

console.log('API URL:', import.meta.env.VITE_API_URL)
const API_URL = import.meta.env.VITE_API_URL || 'https://item-manager-production-dc39.up.railway.app';

function Home() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/items`);
      setItems(res.data);
    } catch (err) {
      setError('Failed to fetch items. Make sure the backend is running.');
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await axios.delete(`${API_URL}/api/items/${id}`);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert('Failed to delete item.');
    }
  };

  return (
    <div className="container mt-3" style={{ maxWidth: '700px' }}>
      {/* Header Card */}
      <div className="card mb-3 shadow-sm">
        <div className="card-body">
          <h5 className="card-title fw-bold">Item Details</h5>
          <p className="card-text text-muted" style={{ fontSize: '0.85rem' }}>
            View, manage, edit, and remove items from the inventory
          </p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {/* No items message */}
      {items.length === 0 && !error && (
        <p style={{ fontSize: '0.85rem', color: '#555' }}>
          No items available. Add a new item from the menu.
        </p>
      )}

      {/* Item Cards */}
      {items.map((item) => (
        <div key={item._id} className="card mb-3 shadow-sm">
          <div className="card-body">
            {/* Image */}
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.name}
                style={{ width: '60px', height: '60px', objectFit: 'cover', marginBottom: '8px' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            ) : (
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  backgroundColor: '#ddd',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  color: '#888',
                }}
              >
                No Image
              </div>
            )}

            <h6 className="fw-bold mb-1">{item.name}</h6>
            <p className="mb-0" style={{ fontSize: '0.85rem' }}>
              <strong>Category:</strong> {item.category}
            </p>
            <p className="mb-0" style={{ fontSize: '0.85rem' }}>
              <strong>Price:</strong> ${item.price}
            </p>
            {item.description && (
              <p className="mb-0" style={{ fontSize: '0.85rem' }}>
                {item.description}
              </p>
            )}
            {item.serialNumber && (
              <p className="mb-1" style={{ fontSize: '0.85rem' }}>
                <strong>Serial Number:</strong> {item.serialNumber}
              </p>
            )}

            <div className="d-flex gap-2 mt-2">
              <button
                className="btn btn-sm btn-secondary"
                style={{ fontSize: '0.8rem', padding: '2px 12px' }}
                onClick={() => navigate(`/edit/${item._id}`)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                style={{ fontSize: '0.8rem', padding: '2px 12px' }}
                onClick={() => handleDelete(item._id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
