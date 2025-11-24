'use client';
import { useState, useEffect } from "react";
import Link from "next/link";
import './products.css'
import { Product } from "../types/product";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const response = await fetch('https://fakestoreapi.com/products');

        const data = await response.json();
        setProducts(data);

      } catch (err :any) {
        setError(err ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h1>Something went wrong</h1>
        <button 
          onClick={() => window.location.reload()} 
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <>
      <h1 className="page-title">Our Products</h1>
      <p className="products-count">Showing {products.length} products</p>
      
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img 
                src={product.image} 
                alt={product.title}
                width={200}
                height={200}
                loading="lazy"
              />
            </div>
            <div>
              <h2>{product.title}</h2>
              <p>{product.category}</p>
              <p className="price">${product.price.toFixed(2)}</p>
              <div>
                ⭐ {product.rating.rate} ({product.rating.count} reviews)
              </div>
              <div className="btn-container">
                <Link 
                href={`/products/${product.id}`} 
                className="view-btn"
              >
                View Details
              </Link>
              </div>
              
            </div>
          </div>
        ))}
      </div>
    </>
  );
}