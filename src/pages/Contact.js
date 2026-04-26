import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.heroSection}>
        <h1 style={styles.heroTitle}>Get In Touch</h1>
        <p style={styles.heroSubtitle}>
          We'd love to hear from you. Send us a message!
        </p>
      </div>

      <div style={styles.content}>
        <div style={styles.formWrapper}>
          {submitted ? (
            <div style={styles.successMessage}>
              <div style={styles.successIcon}>✓</div>
              <h2>Thank You!</h2>
              <p>Your message has been sent successfully.</p>
              <p>We'll get back to you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label htmlFor="name" style={styles.label}>
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="email" style={styles.label}>
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="subject" style={styles.label}>
                  Subject *
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="message" style={styles.label}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Please share your message, feedback, or inquiry..."
                  required
                  rows="6"
                  style={styles.textarea}
                />
              </div>

              <button type="submit" style={styles.submitBtn}>
                Send Message
              </button>
            </form>
          )}
        </div>

        <div style={styles.contactInfo}>
          <h2 style={styles.infoTitle}>Contact Information</h2>
          
          <div style={styles.infoCard}>
            <div style={styles.infoIcon}>📧</div>
            <h3 style={styles.infoHeading}>Email</h3>
            <p style={styles.infoText}>info@ecommerce-app.com</p>
            <p style={styles.infoText}>support@ecommerce-app.com</p>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.infoIcon}>📞</div>
            <h3 style={styles.infoHeading}>Phone</h3>
            <p style={styles.infoText}>+1 (800) 123-4567</p>
            <p style={styles.infoText}>Mon - Fri, 9AM - 6PM EST</p>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.infoIcon}>📍</div>
            <h3 style={styles.infoHeading}>Address</h3>
            <p style={styles.infoText}>123 Tech Street</p>
            <p style={styles.infoText}>Silicon Valley, CA 94025</p>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.infoIcon}>⏰</div>
            <h3 style={styles.infoHeading}>Hours</h3>
            <p style={styles.infoText}>Monday - Friday: 9AM - 6PM</p>
            <p style={styles.infoText}>Saturday & Sunday: Closed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
  },
  heroSection: {
    backgroundColor: '#007bff',
    color: '#fff',
    padding: '60px 30px',
    textAlign: 'center',
  },
  heroTitle: {
    fontSize: '42px',
    fontWeight: '700',
    marginBottom: '10px',
  },
  heroSubtitle: {
    fontSize: '18px',
    fontWeight: '300',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '60px 30px',
  },
  formWrapper: {
    backgroundColor: '#fff',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  formGroup: {
    marginBottom: '25px',
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '8px',
    color: '#333',
    fontWeight: '600',
    fontSize: '14px',
  },
  input: {
    padding: '12px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '14px',
    fontFamily: 'Arial, sans-serif',
    transition: 'border-color 0.3s',
  },
  textarea: {
    padding: '12px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '14px',
    fontFamily: 'Arial, sans-serif',
    resize: 'vertical',
    transition: 'border-color 0.3s',
  },
  submitBtn: {
    padding: '14px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    marginTop: '10px',
  },
  successMessage: {
    textAlign: 'center',
    padding: '60px 40px',
  },
  successIcon: {
    fontSize: '60px',
    color: '#28a745',
    marginBottom: '20px',
  },
  contactInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
  },
  infoTitle: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '10px',
  },
  infoCard: {
    backgroundColor: '#fff',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
  },
  infoIcon: {
    fontSize: '40px',
    marginBottom: '15px',
  },
  infoHeading: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '10px',
  },
  infoText: {
    fontSize: '14px',
    color: '#666',
    lineHeight: '1.6',
    margin: '5px 0',
  },
};

export default Contact;