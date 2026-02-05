import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import JobListings from './components/JobListings';
import Footer from './components/Footer';
import AuthPage from './components/AuthPage';
import CandidateDashboard from './components/CandidateDashboard';
import { jobCategories, jobTypes, fetchJobs } from './data/mockData';
import './App.css';

// Home Page Component
function HomePage({ user }) {
    // Search state
    const [keyword, setKeyword] = useState('');
    const [location, setLocation] = useState('');
    const [category, setCategory] = useState('all');
    const [activeTypes, setActiveTypes] = useState([]);

    // Jobs state
    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch jobs with filters
    const loadJobs = useCallback(async () => {
        setIsLoading(true);
        try {
            const filters = {
                keyword,
                location,
                category: category !== 'all' ? category : null,
                types: activeTypes.length > 0 ? activeTypes : null,
            };
            const results = await fetchJobs(filters);
            setJobs(results);
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setIsLoading(false);
        }
    }, [keyword, location, category, activeTypes]);

    // Initial load
    useEffect(() => {
        loadJobs();
    }, [loadJobs]);

    // Handle search changes
    const handleSearch = (field, value) => {
        switch (field) {
            case 'keyword':
                setKeyword(value);
                break;
            case 'location':
                setLocation(value);
                break;
            case 'category':
                setCategory(value);
                break;
            case 'submit':
                loadJobs();
                break;
            default:
                break;
        }
    };

    // Handle type filter toggle
    const handleTypeToggle = (typeId) => {
        setActiveTypes(prev =>
            prev.includes(typeId)
                ? prev.filter(t => t !== typeId)
                : [...prev, typeId]
        );
    };

    // Handle category select from grid
    const handleCategorySelect = (categoryId) => {
        if (category === categoryId) {
            setCategory('all');
        } else {
            setCategory(categoryId);
        }
    };

    return (
        <div className="app">
            <Header user={user} />

            <main>
                <Hero
                    keyword={keyword}
                    location={location}
                    category={category}
                    categories={jobCategories}
                    jobTypes={jobTypes}
                    activeTypes={activeTypes}
                    onSearch={handleSearch}
                    onTypeToggle={handleTypeToggle}
                    jobCount={jobs.length}
                />

                <CategoryGrid
                    categories={jobCategories}
                    activeCategory={category}
                    onSelect={handleCategorySelect}
                />

                <JobListings
                    jobs={jobs}
                    isLoading={isLoading}
                />
            </main>

            <Footer />
        </div>
    );
}

// Auth Page Wrapper with navigation
function AuthPageWrapper({ onLogin, user }) {
    const navigate = useNavigate();

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    const handleLogin = (userData) => {
        onLogin(userData);
        navigate('/dashboard');
    };

    return <AuthPage onLogin={handleLogin} />;
}

// Dashboard Wrapper with navigation
function DashboardWrapper({ user, onLogout }) {
    const navigate = useNavigate();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const handleLogout = () => {
        onLogout();
        navigate('/');
    };

    return <CandidateDashboard user={user} onLogout={handleLogout} />;
}

// Main App Component
function App() {
    const [user, setUser] = useState(() => {
        // Check for stored user session
        const storedUser = localStorage.getItem('talentops_user');
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const handleLogin = (userData) => {
        setUser(userData);
        localStorage.setItem('talentops_user', JSON.stringify(userData));
    };

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('talentops_user');
    };

    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage user={user} />} />
                <Route
                    path="/login"
                    element={<AuthPageWrapper onLogin={handleLogin} user={user} />}
                />
                <Route
                    path="/dashboard"
                    element={<DashboardWrapper user={user} onLogout={handleLogout} />}
                />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
