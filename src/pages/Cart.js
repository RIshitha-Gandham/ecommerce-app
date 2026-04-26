import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const calculateSubtotal = (price, quantity) => {
    return (price * quantity).toFixed(2);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div style={styles.emptyCart}>
          <p>Your cart is empty</p>
          <a href="/" style={styles.continueShoppingLink}>Continue Shopping</a>
        </div>
      ) : (
        <div style={styles.cartContent}>
          <div style={styles.cartItems}>
            <div style={styles.cartHeader}>
              <span style={{ flex: 2 }}>Product</span>
              <span style={{ flex: 1 }}>Price</span>
              <span style={{ flex: 1 }}>Quantity</span>
              <span style={{ flex: 1 }}>Total</span>
              <span style={{ flex: 0.5 }}>Action</span>
            </div>

            {cartItems.map((item) => (
              <div key={item.id} style={styles.cartItem}>
                <div style={{ ...styles.productInfo, flex: 2 }}>
                  <span style={styles.productImage}>{item.image}</span>
                  <span style={styles.productName}>{item.name}</span>
                </div>
                <span style={{ flex: 1 }}>${item.price.toFixed(2)}</span>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <button
                    style={styles.quantityBtn}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span style={styles.quantityDisplay}>{item.quantity}</span>
                  <button
                    style={styles.quantityBtn}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <span style={{ flex: 1 }}>${calculateSubtotal(item.price, item.quantity)}</span>
                <button
                  style={styles.removeBtn}
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div style={styles.cartSummary}>
            <h2 style={styles.summaryHeading}>Order Summary</h2>
            <div style={styles.summaryRow}>
              <span>Subtotal:</span>
              <span>${calculateTotal()}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Tax:</span>
              <span>${(calculateTotal() * 0.1).toFixed(2)}</span>
            </div>
            <div style={styles.summaryTotal}>
              <span>Total:</span>
              <span>${(parseFloat(calculateTotal()) + (calculateTotal() * 0.1)).toFixed(2)}</span>
            </div>
            <button style={styles.checkoutBtn}>Proceed to Checkout</button>
            <a href="/" style={styles.continueShoppingLink}>Continue Shopping</a>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  heading: {
    textAlign: 'center',
    color: '#333',
    fontSize: '32px',
    marginBottom: '30px',
  },
  emptyCart: {
    textAlign: 'center',
    padding: '60px 20px',
    backgroundColor: '#fff',
    borderRadius: '8px',
  },
  cartContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 350px',
    gap: '30px',
  },
  cartItems: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
  },
  cartHeader: {
    display: 'flex',
    padding: '20px',
    backgroundColor: '#f9f9f9',
    fontWeight: '600',
    borderBottom: '1px solid #ddd',
    alignItems: 'center',
  },
  cartItem: {
    display: 'flex',
    padding: '20px',
    borderBottom: '1px solid #eee',
    alignItems: 'center',
    gap: '10px',
  },
  productInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  productImage: {
    fontSize: '30px',
  },
  productName: {
    fontWeight: '500',
    color: '#333',
  },
  quantityBtn: {
    width: '30px',
    height: '30px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    backgroundColor: '#fff',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'background-color 0.3s',
  },
  quantityDisplay: {
    width: '40px',
    textAlign: 'center',
    fontWeight: '500',
  },
  removeBtn: {
    padding: '8px 12px',
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '600',
    transition: 'background-color 0.3s',
  },
  cartSummary: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '25px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    height: 'fit-content',
  },
  summaryHeading: {
    fontSize: '20px',
    marginBottom: '20px',
    color: '#333',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '12px',
    color: '#666',
    fontSize: '14px',
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '20px',
    paddingTop: '15px',
    borderTop: '2px solid #ddd',
    fontWeight: '600',
    fontSize: '16px',
    color: '#333',
  },
  checkoutBtn: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginBottom: '12px',
    transition: 'background-color 0.3s',
  },
  continueShoppingLink: {
    display: 'inline-block',
    width: '100%',
    textAlign: 'center',
    padding: '12px',
    color: '#007bff',
    textDecoration: 'none',
    borderTop: '1px solid #ddd',
    fontSize: '14px',
    marginTop: '12px',
  },
};

export default Cart;