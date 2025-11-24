import './about.css'

export default function About() {
  return (
    <div className="about-container">
      <h1>About Our Store</h1>
      <div className="about-content">
        <p>
          Welcome to our Products Store! We are dedicated to providing you with 
          the best products at the most competitive prices.
        </p>
        <p>
          Our mission is to make online shopping easy, safe, and enjoyable for 
          everyone. We offer a wide range of products from electronics to fashion.
        </p>
        <div>
          <div className="feature">
            <h3>🚚 Fast Shipping</h3>
            <p>Get your products delivered quickly to your doorstep</p>
          </div>
          <div className="feature">
            <h3>💳 Secure Payment</h3>
            <p>Shop with confidence using our secure payment system</p>
          </div>
          <div className="feature">
            <h3>🔄 Easy Returns</h3>
            <p>30-day return policy on all products</p>
          </div>
          <div className="feature">
            <h3>⭐ Quality Products</h3>
            <p>Only the best quality products for our customers</p>
          </div>
        </div>
      </div>
    </div>
  )
}
