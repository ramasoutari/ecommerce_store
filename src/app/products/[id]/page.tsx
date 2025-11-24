'use client';
import { Product } from '../../types/product'
import Link from 'next/link'
import './ProductDetails.css'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function ProductDetails() {
  const params = useParams();
  const id = params.id as string;
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true)
        const response = await fetch(`https://fakestoreapi.com/products/${id}`)
        const productData = await response.json()
        setProduct(productData)
      } catch (err:any) {
        setError(err  ? err.message : 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }
    if (id) {
      fetchProduct()
    }
  }, [id])

 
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
    <div className="product-details">
      <Link href="/products" className="back-btn">← Back to Products</Link>
      
      <div className="details-container">
        <div className="details-image">
          <img src={product?.image} alt={product?.title} />
        </div>
        
        <div className="details-info">
          <span className="details-category">{product?.category}</span>
          <h1>{product?.title}</h1>
          
          <div>
            <span>⭐ {product?.rating.rate}({product?.rating.count} reviews)</span>
          </div>
          
          <p className="details-price">${product?.price.toFixed(2)}</p>
          <p className="details-description">{product?.description}</p>
          
          <button className="add-to-cart-btn">Add to Cart</button>
          
          <div className="product-specs">
            <h3>Product Features:</h3>
            <ul>
              <li>High Quality Materials</li>
              <li>1 Year Warranty</li>
              <li>Free Shipping</li>
              <li>30-Day Returns</li>
              <li>Secure Payment</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}