import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Catalogue = () => {
  const [notification, setNotification] = useState(null);
  const { addToCart } = useContext(CartContext);

  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: '$79.99',
      description: 'High-quality wireless headphones with noise cancellation',
      image: '🎧'
    },
    {
      id: 2,
      name: 'Smartwatch',
      price: '$199.99',
      description: 'Advanced smartwatch with fitness tracking and notifications',
      image: '⌚'
    },
    {
      id: 3,
      name: 'USB-C Cable',
      price: '$12.99',
      description: 'Durable 2-meter USB-C charging cable',
      image: '🔌'
    },
    {
      id: 4,
      name: 'Wireless Charger',
      price: '$34.99',
      description: 'Fast wireless charging pad compatible with all Qi devices',
      image: '🔋'
    },
    {
      id: 5,
      name: 'Phone Case',
      price: '$24.99',
      description: 'Protective phone case with premium materials',
      image: '📱'
    },
    {
      id: 6,
      name: 'Screen Protector',
      price: '$9.99',
      description: 'Tempered glass screen protector with easy installation',
      image: '🛡️'
    },
    {
      id: 7,
      name: 'Portable Speaker',
      price: '$49.99',
      description: 'Waterproof Bluetooth speaker with 360-degree sound',
      image: '🔊'
    },
    {
      id: 8,
      name: 'Phone Stand',
      price: '$15.99',
      description: 'Adjustable phone stand for desk and tabletop',
      image: '📐'
    }
  ];

  const handleAddToCart = (product) => {
    // Add product to cart context
    addToCart({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price.replace('$', '')),
      image: product.image
    });
    
    // Show notification
    setNotification(product.name);
    
    // Auto-dismiss notification after 2 seconds
    setTimeout(() => {
      setNotification(null);
    }, 2000);
  };

  return (
    <div style={styles.container}>
      {notification && (
        <div style={styles.notification}>
          <span style={styles.notificationIcon}>✓</span>
          <span style={styles.notificationText}>
            {notification} added to cart!
          </span>
        </div>
      )}
      <h1 style={styles.heading}>Product Catalogue</h1>
      <div style={styles.productsGrid}>
        {products.map((product) => (
          <div key={product.id} style={styles.productCard}>
            <div style={styles.productImage}>{product.image}</div>
            <h2 style={styles.productName}>{product.name}</h2>
            <p style={styles.productDescription}>{product.description}</p>
            <p style={styles.productPrice}>{product.price}</p>
            <button
              style={styles.addToCartBtn}
              onClick={() => handleAddToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
  },
  notification: {
    position: 'fixed',
    top: '80px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#28a745',
    color: '#fff',
    padding: '15px 25px',
    borderRadius: '4px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    zIndex: 100,
    animation: 'slideDown 0.3s ease-out',
  },
  notificationIcon: {
    fontSize: '20px',
    fontWeight: 'bold',
  },
  notificationText: {
    fontSize: '16px',
    fontWeight: '500',
  },
  heading: {
    textAlign: 'center',
    color: '#333',
    fontSize: '36px',
    marginBottom: '40px',
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    padding: '20px',
    textAlign: 'center',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer',
  },
  productImage: {
    fontSize: '60px',
    marginBottom: '15px',
  },
  productName: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '10px',
  },
  productDescription: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '15px',
    minHeight: '40px',
  },
  productPrice: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#007bff',
    marginBottom: '20px',
  },
  addToCartBtn: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'backgroundColor 0.3s',
  },
};

export default Catalogue;