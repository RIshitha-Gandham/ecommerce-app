import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isLoggedIn, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.navContainer}>
        <Link to="/" style={styles.logo}>
          🛍️ EcommerceApp
        </Link>

        <button style={styles.hamburger} onClick={toggleMobileMenu}>
          ☰
        </button>

        <ul style={{
          ...styles.navList,
          ...(isMobileMenuOpen ? styles.navListMobile : {})
        }}>
          <li style={styles.navItem}>
            <Link to="/catalogue" style={styles.navLink}>
              Catalogue
            </Link>
          </li>
          <li style={styles.navItem}>
            <Link to="/cart" style={styles.navLink}>
              Cart
            </Link>
          </li>
          <li style={styles.navItem}>
            <Link to="/about" style={styles.navLink}>
              About
            </Link>
          </li>
          <li style={styles.navItem}>
            <Link to="/contact" style={styles.navLink}>
              Contact
            </Link>
          </li>
          {isLoggedIn ? (
            <>
              <li style={styles.navItem}>
                <span style={styles.profileSection}>
                  <span style={styles.profileIcon}>👤</span>
                  <span style={styles.profileEmail}>{user?.email}</span>
                </span>
              </li>
              <li style={styles.navItem}>
                <button
                  onClick={handleLogout}
                  style={styles.logoutBtn}
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li style={styles.navItem}>
                <Link to="/login" style={styles.navLink}>
                  Login
                </Link>
              </li>
              <li style={styles.navItem}>
                <Link to="/register" style={styles.navLinkBtn}>
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: '#333',
    padding: '15px 0',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 30px',
  },
  logo: {
    color: '#fff',
    fontSize: '24px',
    fontWeight: 'bold',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  navList: {
    display: 'flex',
    listStyle: 'none',
    gap: '30px',
    margin: 0,
    padding: 0,
  },
  navListMobile: {
    position: 'absolute',
    top: '60px',
    left: 0,
    right: 0,
    backgroundColor: '#333',
    flexDirection: 'column',
    gap: '15px',
    padding: '20px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  navItem: {
    margin: 0,
  },
  navLink: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: '500',
    transition: 'color 0.3s',
    padding: '8px 15px',
    borderRadius: '4px',
    display: 'inline-block',
  },
  navLinkBtn: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: '600',
    padding: '10px 20px',
    backgroundColor: '#007bff',
    borderRadius: '4px',
    transition: 'background-color 0.3s',
    display: 'inline-block',
  },
  profileSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#fff',
    fontSize: '14px',
  },
  profileIcon: {
    fontSize: '20px',
  },
  profileEmail: {
    maxWidth: '150px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  logoutBtn: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
    padding: '10px 20px',
    backgroundColor: '#dc3545',
    borderRadius: '4px',
    transition: 'background-color 0.3s',
    border: 'none',
    cursor: 'pointer',
  },
  hamburger: {
    display: 'none',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#fff',
    fontSize: '24px',
    cursor: 'pointer',
  },
  '@media (maxWidth: 768px)': {
    hamburger: {
      display: 'block',
    },
    navList: {
      display: 'none',
    },
  },
};

export default Navbar;
