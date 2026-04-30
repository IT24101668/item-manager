import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://item-manager-production-dc39.up.railway.app';

function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    serialNumber: '',
    imageUrl: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/items/${id}`);
        const { name, category, price, description, serialNumber, imageUrl } = res.data;
        setFormData({ name, category, price, description, serialNumber, imageUrl });
      } catch (err) {
        setError('Failed to load item.');
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.category || !formData.price) {
      setError('Name, Category, and Price are required.');
      return;
    }

    try {
      await axios.put(`${API_URL}/api/items/${id}`, {
        ...formData,
        price: Number(formData.price),
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update item.');
    }
  };

  if (loading) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-3" style={{ maxWidth: '700px' }}>
      <div className="card shadow-sm" style={{ maxWidth: '400px', margin: '0 auto' }}>
        <div className="card-body">
          <h5 className="fw-bold mb-3">Edit Item</h5>

          {error && (
            <div className="alert alert-danger py-1" style={{ fontSize: '0.85rem' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-2">
              <label className="form-label mb-1" style={{ fontSize: '0.8rem', fontWeight: '600' }}>
                Item Name
              </label>
              <input
                type="text"
                className="form-control form-control-sm"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-2">
              <label className="form-label mb-1" style={{ fontSize: '0.8rem', fontWeight: '600' }}>
                Category
              </label>
              <input
                type="text"
                className="form-control form-control-sm"
                name="category"
                value={formData.category}
                onChange={handleChange}
              />
            </div>

            <div className="mb-2">
              <label className="form-label mb-1" style={{ fontSize: '0.8rem', fontWeight: '600' }}>
                Price
              </label>
              <input
                type="number"
                className="form-control form-control-sm"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="0.01"
              />
            </div>

            <div className="mb-2">
              <label className="form-label mb-1" style={{ fontSize: '0.8rem', fontWeight: '600' }}>
                Description
              </label>
              <textarea
                className="form-control form-control-sm"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
              />
            </div>

            <div className="mb-2">
              <label className="form-label mb-1" style={{ fontSize: '0.8rem', fontWeight: '600' }}>
                Serial Number
              </label>
              <textarea
                className="form-control form-control-sm"
                name="serialNumber"
                value={formData.serialNumber}
                onChange={handleChange}
                rows={2}
              />
            </div>

            <div className="mb-3">
              <label className="form-label mb-1" style={{ fontSize: '0.8rem', fontWeight: '600' }}>
                Image URL
              </label>
              <input
                type="text"
                className="form-control form-control-sm"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
              />
            </div>

            <div className="d-flex gap-2">
              <button
                type="submit"
                className="btn btn-sm"
                style={{
                  backgroundColor: '#2c3e8c',
                  color: '#fff',
                  fontSize: '0.85rem',
                  padding: '4px 16px',
                }}
              >
                Update Item
              </button>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                style={{ fontSize: '0.85rem', padding: '4px 16px' }}
                onClick={() => navigate('/')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditItem;
