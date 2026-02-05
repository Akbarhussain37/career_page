import { useState } from 'react';
import './AuthPage.css';

const AuthPage = ({ onLogin, onClose }) => {
    const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState('');

    // Form states
    const [loginForm, setLoginForm] = useState({ email: '', password: '' });
    const [registerForm, setRegisterForm] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [forgotEmail, setForgotEmail] = useState('');

    // Validation
    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validateLoginForm = () => {
        const newErrors = {};
        if (!loginForm.email) newErrors.email = 'Email is required';
        else if (!validateEmail(loginForm.email)) newErrors.email = 'Invalid email format';
        if (!loginForm.password) newErrors.password = 'Password is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateRegisterForm = () => {
        const newErrors = {};
        if (!registerForm.fullName) newErrors.fullName = 'Full name is required';
        if (!registerForm.email) newErrors.email = 'Email is required';
        else if (!validateEmail(registerForm.email)) newErrors.email = 'Invalid email format';
        if (!registerForm.password) newErrors.password = 'Password is required';
        else if (registerForm.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
        if (!registerForm.confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
        else if (registerForm.password !== registerForm.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handlers
    const handleLogin = async (e) => {
        e.preventDefault();
        if (!validateLoginForm()) return;

        setIsLoading(true);
        setErrors({});

        try {
            // Simulate API call - Replace with actual Talent Ops auth service
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Mock successful login
            const user = {
                id: 1,
                name: 'John Doe',
                email: loginForm.email,
                token: 'mock-jwt-token',
            };

            if (onLogin) onLogin(user);
            setSuccessMessage('Login successful! Redirecting...');
        } catch (error) {
            setErrors({ general: 'Invalid email or password. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!validateRegisterForm()) return;

        setIsLoading(true);
        setErrors({});

        try {
            // Simulate API call - Replace with actual Talent Ops auth service
            await new Promise(resolve => setTimeout(resolve, 1500));

            setSuccessMessage('Account created successfully! Please check your email to verify your account.');
            setTimeout(() => {
                setMode('login');
                setSuccessMessage('');
            }, 3000);
        } catch (error) {
            setErrors({ general: 'Registration failed. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleForgotPassword = async (e) => {
        e.preventDefault();
        if (!forgotEmail || !validateEmail(forgotEmail)) {
            setErrors({ email: 'Please enter a valid email address' });
            return;
        }

        setIsLoading(true);
        setErrors({});

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            setSuccessMessage('Password reset link sent! Check your email.');
        } catch (error) {
            setErrors({ general: 'Failed to send reset email. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSocialLogin = (provider) => {
        // Placeholder for future SSO integration (Google/LinkedIn)
        console.log(`Login with ${provider}`);
        alert(`${provider} login coming soon! This will integrate with your Talent Ops SSO.`);
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setErrors({});
        setSuccessMessage('');
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                {/* Left Side - Branding */}
                <div className="auth-branding">
                    <div className="auth-branding-content">
                        <a href="/" className="auth-logo">
                            <span className="logo-icon">💼</span>
                            <span className="logo-text">
                                <span className="logo-primary">Talent</span>
                                <span className="logo-secondary">Ops</span>
                            </span>
                        </a>
                        <h2 className="auth-tagline">
                            Your Career Journey <span className="gradient-text">Starts Here</span>
                        </h2>
                        <p className="auth-description">
                            Join thousands of candidates who have found their dream jobs through our platform.
                        </p>
                        <div className="auth-features">
                            <div className="auth-feature">
                                <span className="feature-icon">📋</span>
                                <span>Track your applications in one place</span>
                            </div>
                            <div className="auth-feature">
                                <span className="feature-icon">🔔</span>
                                <span>Get notified about new opportunities</span>
                            </div>
                            <div className="auth-feature">
                                <span className="feature-icon">⭐</span>
                                <span>Save jobs and search filters</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="auth-form-section">
                    <div className="auth-card">
                        {/* Success Message */}
                        {successMessage && (
                            <div className="alert alert-success">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                                {successMessage}
                            </div>
                        )}

                        {/* Error Message */}
                        {errors.general && (
                            <div className="alert alert-error">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="15" y1="9" x2="9" y2="15" />
                                    <line x1="9" y1="9" x2="15" y2="15" />
                                </svg>
                                {errors.general}
                            </div>
                        )}

                        {/* Login Form */}
                        {mode === 'login' && (
                            <>
                                <div className="auth-header">
                                    <h1 className="auth-title">Welcome Back</h1>
                                    <p className="auth-subtitle">Sign in to continue to your account</p>
                                </div>

                                <form onSubmit={handleLogin} className="auth-form">
                                    <div className="form-group">
                                        <label htmlFor="login-email" className="form-label">Email Address</label>
                                        <div className="input-wrapper">
                                            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                <polyline points="22,6 12,13 2,6" />
                                            </svg>
                                            <input
                                                id="login-email"
                                                type="email"
                                                className={`form-input ${errors.email ? 'error' : ''}`}
                                                placeholder="you@example.com"
                                                value={loginForm.email}
                                                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                                                disabled={isLoading}
                                            />
                                        </div>
                                        {errors.email && <span className="form-error">{errors.email}</span>}
                                    </div>

                                    <div className="form-group">
                                        <div className="form-label-row">
                                            <label htmlFor="login-password" className="form-label">Password</label>
                                            <button
                                                type="button"
                                                className="form-link"
                                                onClick={() => switchMode('forgot')}
                                            >
                                                Forgot password?
                                            </button>
                                        </div>
                                        <div className="input-wrapper">
                                            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                            </svg>
                                            <input
                                                id="login-password"
                                                type="password"
                                                className={`form-input ${errors.password ? 'error' : ''}`}
                                                placeholder="••••••••"
                                                value={loginForm.password}
                                                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                                                disabled={isLoading}
                                            />
                                        </div>
                                        {errors.password && <span className="form-error">{errors.password}</span>}
                                    </div>

                                    <button
                                        type="submit"
                                        className={`btn btn-primary btn-lg btn-full ${isLoading ? 'loading' : ''}`}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <>
                                                <span className="btn-spinner"></span>
                                                Signing in...
                                            </>
                                        ) : 'Sign In'}
                                    </button>
                                </form>

                                <div className="auth-divider">
                                    <span>or continue with</span>
                                </div>

                                <div className="social-login">
                                    <button
                                        type="button"
                                        className="btn btn-social"
                                        onClick={() => handleSocialLogin('Google')}
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24">
                                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                        </svg>
                                        Google
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-social"
                                        onClick={() => handleSocialLogin('LinkedIn')}
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                        </svg>
                                        LinkedIn
                                    </button>
                                </div>

                                <p className="auth-switch">
                                    Don't have an account?{' '}
                                    <button type="button" className="link" onClick={() => switchMode('register')}>
                                        Create one now
                                    </button>
                                </p>
                            </>
                        )}

                        {/* Register Form */}
                        {mode === 'register' && (
                            <>
                                <div className="auth-header">
                                    <h1 className="auth-title">Create Account</h1>
                                    <p className="auth-subtitle">Join our community of job seekers</p>
                                </div>

                                <form onSubmit={handleRegister} className="auth-form">
                                    <div className="form-group">
                                        <label htmlFor="register-name" className="form-label">Full Name</label>
                                        <div className="input-wrapper">
                                            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                                <circle cx="12" cy="7" r="4" />
                                            </svg>
                                            <input
                                                id="register-name"
                                                type="text"
                                                className={`form-input ${errors.fullName ? 'error' : ''}`}
                                                placeholder="John Doe"
                                                value={registerForm.fullName}
                                                onChange={(e) => setRegisterForm({ ...registerForm, fullName: e.target.value })}
                                                disabled={isLoading}
                                            />
                                        </div>
                                        {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="register-email" className="form-label">Email Address</label>
                                        <div className="input-wrapper">
                                            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                <polyline points="22,6 12,13 2,6" />
                                            </svg>
                                            <input
                                                id="register-email"
                                                type="email"
                                                className={`form-input ${errors.email ? 'error' : ''}`}
                                                placeholder="you@example.com"
                                                value={registerForm.email}
                                                onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                                                disabled={isLoading}
                                            />
                                        </div>
                                        {errors.email && <span className="form-error">{errors.email}</span>}
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="register-password" className="form-label">Password</label>
                                        <div className="input-wrapper">
                                            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                            </svg>
                                            <input
                                                id="register-password"
                                                type="password"
                                                className={`form-input ${errors.password ? 'error' : ''}`}
                                                placeholder="Min. 8 characters"
                                                value={registerForm.password}
                                                onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                                                disabled={isLoading}
                                            />
                                        </div>
                                        {errors.password && <span className="form-error">{errors.password}</span>}
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="register-confirm" className="form-label">Confirm Password</label>
                                        <div className="input-wrapper">
                                            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                            </svg>
                                            <input
                                                id="register-confirm"
                                                type="password"
                                                className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                                                placeholder="••••••••"
                                                value={registerForm.confirmPassword}
                                                onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                                                disabled={isLoading}
                                            />
                                        </div>
                                        {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
                                    </div>

                                    <button
                                        type="submit"
                                        className={`btn btn-primary btn-lg btn-full ${isLoading ? 'loading' : ''}`}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <>
                                                <span className="btn-spinner"></span>
                                                Creating account...
                                            </>
                                        ) : 'Create Account'}
                                    </button>
                                </form>

                                <p className="auth-switch">
                                    Already have an account?{' '}
                                    <button type="button" className="link" onClick={() => switchMode('login')}>
                                        Sign in
                                    </button>
                                </p>
                            </>
                        )}

                        {/* Forgot Password Form */}
                        {mode === 'forgot' && (
                            <>
                                <div className="auth-header">
                                    <h1 className="auth-title">Reset Password</h1>
                                    <p className="auth-subtitle">Enter your email to receive a reset link</p>
                                </div>

                                <form onSubmit={handleForgotPassword} className="auth-form">
                                    <div className="form-group">
                                        <label htmlFor="forgot-email" className="form-label">Email Address</label>
                                        <div className="input-wrapper">
                                            <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                <polyline points="22,6 12,13 2,6" />
                                            </svg>
                                            <input
                                                id="forgot-email"
                                                type="email"
                                                className={`form-input ${errors.email ? 'error' : ''}`}
                                                placeholder="you@example.com"
                                                value={forgotEmail}
                                                onChange={(e) => setForgotEmail(e.target.value)}
                                                disabled={isLoading}
                                            />
                                        </div>
                                        {errors.email && <span className="form-error">{errors.email}</span>}
                                    </div>

                                    <button
                                        type="submit"
                                        className={`btn btn-primary btn-lg btn-full ${isLoading ? 'loading' : ''}`}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <>
                                                <span className="btn-spinner"></span>
                                                Sending...
                                            </>
                                        ) : 'Send Reset Link'}
                                    </button>
                                </form>

                                <p className="auth-switch">
                                    Remember your password?{' '}
                                    <button type="button" className="link" onClick={() => switchMode('login')}>
                                        Back to sign in
                                    </button>
                                </p>
                            </>
                        )}

                        {/* Terms */}
                        <p className="auth-terms">
                            By continuing, you agree to our{' '}
                            <a href="#terms">Terms of Service</a> and{' '}
                            <a href="#privacy">Privacy Policy</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
