import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

export default function Checkout() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await fetch(`/api/products/${id}`);
        if (!response.ok) throw new Error('Unable to load product');
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleBuy = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('ecomToken');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId: id, quantity }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Checkout failed');
      }

      setSuccess('Order placed successfully!');
      setTimeout(() => navigate('/orders'), 1000);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <p>Loading checkout...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <div className="checkout-card">
        <img src={`${backendUrl}${product.image}`} alt={product.name} />
        <div className="checkout-details">
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>Price: ₹{product.price}</p>
          <form onSubmit={handleBuy}>
            <label>
              Quantity
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
            </label>
            <button className="btn-primary" type="submit">
              Place Order
            </button>
          </form>
          {success && <p className="success">{success}</p>}
        </div>
      </div>
    </div>
  );
}
