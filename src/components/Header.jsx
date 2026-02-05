import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = ({ user }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    {/* Logo */}
                    <Link to="/" className="logo">
                        <span className="logo-icon">💼</span>
                        <span className="logo-text">
                            <span className="logo-primary">Talent</span>
                            <span className="logo-secondary">Ops</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="nav-desktop">
                        <Link to="/" className="nav-link active">Home</Link>
                        <a href="#jobs" className="nav-link">Browse Jobs</a>
                        <a href="#categories" className="nav-link">Categories</a>
                        <a href="#about" className="nav-link">About</a>
                    </nav>

                    {/* Auth Buttons */}
                    <div className="header-actions">
                        {user ? (
                            <Link to="/dashboard" className="btn btn-ghost">
                                <span className="user-avatar-sm">
                                    {user.name?.charAt(0) || 'U'}
                                </span>
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-ghost">Login</Link>
                                <Link to="/login" className="btn btn-primary">Register</Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
                        onClick={toggleMobileMenu}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>

                {/* Mobile Navigation */}
                <nav className={`nav-mobile ${isMobileMenuOpen ? 'open' : ''}`}>
                    <Link to="/" className="nav-link active" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                    <a href="#jobs" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Browse Jobs</a>
                    <a href="#categories" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Categories</a>
                    <a href="#about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>About</a>
                    <div className="mobile-auth">
                        {user ? (
                            <Link
                                to="/dashboard"
                                className="btn btn-primary btn-lg"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                My Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="btn btn-secondary btn-lg"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/login"
                                    className="btn btn-primary btn-lg"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
