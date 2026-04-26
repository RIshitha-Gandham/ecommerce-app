import React from 'react';

const About = () => {
  return (
    <div style={styles.container}>
      <div style={styles.heroSection}>
        <h1 style={styles.heroTitle}>About Us</h1>
        <p style={styles.heroSubtitle}>
          Your trusted destination for quality electronics and gadgets
        </p>
      </div>

      <div style={styles.content}>
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Story</h2>
          <p style={styles.sectionContent}>
            Founded in 2020, our e-commerce platform has been dedicated to providing customers
            with the highest quality electronics and gadgets at competitive prices. What started
            as a small venture has grown into a trusted marketplace serving thousands of satisfied
            customers worldwide.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Mission</h2>
          <p style={styles.sectionContent}>
            Our mission is to make cutting-edge technology accessible and affordable for everyone.
            We believe in delivering exceptional value through quality products, competitive pricing,
            and outstanding customer service. We are committed to building lasting relationships with
            our customers and constantly innovating to meet their evolving needs.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Why Choose Us?</h2>
          <ul style={styles.list}>
            <li style={styles.listItem}>✓ Wide selection of quality products</li>
            <li style={styles.listItem}>✓ Competitive pricing and regular discounts</li>
            <li style={styles.listItem}>✓ Fast and reliable shipping</li>
            <li style={styles.listItem}>✓ 30-day money-back guarantee</li>
            <li style={styles.listItem}>✓ 24/7 customer support</li>
            <li style={styles.listItem}>✓ Secure and encrypted transactions</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Team</h2>
          <div style={styles.teamGrid}>
            <div style={styles.teamCard}>
              <div style={styles.teamImage}>👔</div>
              <h3 style={styles.teamName}>John Smith</h3>
              <p style={styles.teamRole}>Founder & CEO</p>
              <p style={styles.teamBio}>
                Visionary leader with 15+ years in the tech industry
              </p>
            </div>
            <div style={styles.teamCard}>
              <div style={styles.teamImage}>👩‍💼</div>
              <h3 style={styles.teamName}>Sarah Johnson</h3>
              <p style={styles.teamRole}>Operations Manager</p>
              <p style={styles.teamBio}>
                Expert in supply chain management and logistics
              </p>
            </div>
            <div style={styles.teamCard}>
              <div style={styles.teamImage}>👨‍💻</div>
              <h3 style={styles.teamName}>Mike Chen</h3>
              <p style={styles.teamRole}>Lead Developer</p>
              <p style={styles.teamBio}>
                Full-stack developer passionate about creating seamless experiences
              </p>
            </div>
            <div style={styles.teamCard}>
              <div style={styles.teamImage}>👩‍🔧</div>
              <h3 style={styles.teamName}>Emily Davis</h3>
              <p style={styles.teamRole}>Customer Support Lead</p>
              <p style={styles.teamBio}>
                Dedicated to ensuring customer satisfaction and support
              </p>
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Contact Us</h2>
          <div style={styles.contactInfo}>
            <p><strong>Email:</strong> info@ecommerce-app.com</p>
            <p><strong>Phone:</strong> +1 (800) 123-4567</p>
            <p><strong>Address:</strong> 123 Tech Street, Silicon Valley, CA 94025</p>
            <p><strong>Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM EST</p>
          </div>
        </section>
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
    padding: '80px 30px',
    textAlign: 'center',
  },
  heroTitle: {
    fontSize: '48px',
    fontWeight: '700',
    marginBottom: '15px',
  },
  heroSubtitle: {
    fontSize: '20px',
    fontWeight: '300',
  },
  content: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '60px 30px',
  },
  section: {
    backgroundColor: '#fff',
    padding: '40px',
    marginBottom: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
  },
  sectionTitle: {
    fontSize: '28px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '20px',
  },
  sectionContent: {
    fontSize: '16px',
    lineHeight: '1.8',
    color: '#666',
  },
  list: {
    listStyle: 'none',
    padding: '0',
    margin: '0',
  },
  listItem: {
    fontSize: '16px',
    color: '#333',
    marginBottom: '15px',
    lineHeight: '1.6',
  },
  teamGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '25px',
    marginTop: '30px',
  },
  teamCard: {
    backgroundColor: '#f9f9f9',
    padding: '25px',
    borderRadius: '8px',
    textAlign: 'center',
    border: '1px solid #eee',
  },
  teamImage: {
    fontSize: '60px',
    marginBottom: '15px',
  },
  teamName: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '5px',
  },
  teamRole: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#007bff',
    marginBottom: '10px',
  },
  teamBio: {
    fontSize: '13px',
    color: '#666',
    lineHeight: '1.6',
  },
  contactInfo: {
    fontSize: '16px',
    color: '#333',
    lineHeight: '2',
  },
};

export default About;