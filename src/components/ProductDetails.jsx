import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import "../components/common.css";

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/products/${id}`);
        if (response.status === 404) {
          setError('Product not found.');
          return;
        }
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }
        const data = await response.json();
        setProduct(data);
      } catch (fetchError) {
        console.error(fetchError);
        setError('Unable to load product.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p>Loading product...</p>;
  }

  if (error) {
    return <h1>{error}</h1>;
  }

  if (!product) {
    return <h1>Product not found.</h1>;
  }

  return (
    <div className="details">
      <h1>{product.name}</h1>
      <img src={`${backendUrl}${product.image}`} alt={product.name} />
      <h2>Price: ₹{product.price}</h2>
      <h3>Description:</h3>
      <p>{product.description}</p>
      <Link className="btn-primary" to={`/checkout/${id}`}>
        Buy Now
      </Link>
    </div>
  );
}
