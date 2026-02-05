import { useState, useEffect } from 'react';
import './CandidateDashboard.css';

const CandidateDashboard = ({ user, onLogout }) => {
    const [activeTab, setActiveTab] = useState('applications');
    const [applications, setApplications] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Mock data - Replace with actual API calls
    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            await new Promise(resolve => setTimeout(resolve, 800));

            // Mock applications
            setApplications([
                {
                    id: 1,
                    jobTitle: 'Senior Frontend Engineer',
                    company: 'TalentOps Inc.',
                    appliedDate: '2024-01-28',
                    status: 'in-review',
                    statusLabel: 'In Review',
                },
                {
                    id: 2,
                    jobTitle: 'Product Designer',
                    company: 'Creative Labs',
                    appliedDate: '2024-01-25',
                    status: 'interview',
                    statusLabel: 'Interview Scheduled',
                },
                {
                    id: 3,
                    jobTitle: 'Full Stack Developer',
                    company: 'Tech Solutions',
                    appliedDate: '2024-01-20',
                    status: 'pending',
                    statusLabel: 'Application Sent',
                },
                {
                    id: 4,
                    jobTitle: 'UX Researcher',
                    company: 'Design Studio',
                    appliedDate: '2024-01-15',
                    status: 'rejected',
                    statusLabel: 'Not Selected',
                },
            ]);

            // Mock saved jobs
            setSavedJobs([
                {
                    id: 1,
                    title: 'DevOps Engineer',
                    company: 'Cloud Systems',
                    location: 'Remote',
                    salary: '$120,000 - $150,000',
                    type: 'Full-time',
                },
                {
                    id: 2,
                    title: 'Mobile Developer',
                    company: 'App Studio',
                    location: 'New York, NY',
                    salary: '$110,000 - $140,000',
                    type: 'Full-time',
                },
            ]);

            setIsLoading(false);
        };

        fetchData();
    }, []);

    // Profile completion calculation
    const profileCompletion = 75;
    const profileItems = [
        { label: 'Basic Info', completed: true },
        { label: 'Work Experience', completed: true },
        { label: 'Education', completed: true },
        { label: 'Skills', completed: false },
        { label: 'Resume Upload', completed: false },
    ];

    const getStatusClass = (status) => {
        const statusClasses = {
            'pending': 'status-pending',
            'in-review': 'status-review',
            'interview': 'status-interview',
            'offered': 'status-offered',
            'rejected': 'status-rejected',
        };
        return statusClasses[status] || 'status-pending';
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    return (
        <div className="dashboard">
            {/* Header */}
            <header className="dashboard-header">
                <div className="container">
                    <div className="dashboard-header-content">
                        <a href="/" className="logo">
                            <span className="logo-icon">💼</span>
                            <span className="logo-text">
                                <span className="logo-primary">Talent</span>
                                <span className="logo-secondary">Ops</span>
                            </span>
                        </a>
                        <div className="dashboard-nav">
                            <a href="/" className="nav-link">Browse Jobs</a>
                            <div className="user-menu">
                                <button className="user-menu-trigger">
                                    <span className="user-avatar">
                                        {user?.name?.charAt(0) || 'U'}
                                    </span>
                                    <span className="user-name">{user?.name || 'User'}</span>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </button>
                                <div className="user-dropdown">
                                    <a href="#profile" className="dropdown-item">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                            <circle cx="12" cy="7" r="4" />
                                        </svg>
                                        My Profile
                                    </a>
                                    <a href="#settings" className="dropdown-item">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="3" />
                                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                                        </svg>
                                        Settings
                                    </a>
                                    <div className="dropdown-divider"></div>
                                    <button className="dropdown-item logout" onClick={onLogout}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                            <polyline points="16 17 21 12 16 7" />
                                            <line x1="21" y1="12" x2="9" y2="12" />
                                        </svg>
                                        Sign Out
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="dashboard-main">
                <div className="container">
                    {/* Welcome Banner */}
                    <div className="welcome-banner">
                        <div className="welcome-content">
                            <h1>Welcome back, {user?.name?.split(' ')[0] || 'User'}! 👋</h1>
                            <p>Here's an overview of your job search activity</p>
                        </div>
                        <a href="/" className="btn btn-primary">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                            Find Jobs
                        </a>
                    </div>

                    {/* Dashboard Grid */}
                    <div className="dashboard-grid">
                        {/* Main Section */}
                        <div className="dashboard-content">
                            {/* Stats Cards */}
                            <div className="stats-grid">
                                <div className="stat-card">
                                    <div className="stat-icon applications">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <polyline points="14 2 14 8 20 8" />
                                            <line x1="16" y1="13" x2="8" y2="13" />
                                            <line x1="16" y1="17" x2="8" y2="17" />
                                            <polyline points="10 9 9 9 8 9" />
                                        </svg>
                                    </div>
                                    <div className="stat-info">
                                        <span className="stat-value">{applications.length}</span>
                                        <span className="stat-label">Applications</span>
                                    </div>
                                </div>

                                <div className="stat-card">
                                    <div className="stat-icon interviews">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                            <line x1="16" y1="2" x2="16" y2="6" />
                                            <line x1="8" y1="2" x2="8" y2="6" />
                                            <line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                    </div>
                                    <div className="stat-info">
                                        <span className="stat-value">
                                            {applications.filter(a => a.status === 'interview').length}
                                        </span>
                                        <span className="stat-label">Interviews</span>
                                    </div>
                                </div>

                                <div className="stat-card">
                                    <div className="stat-icon saved">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                                        </svg>
                                    </div>
                                    <div className="stat-info">
                                        <span className="stat-value">{savedJobs.length}</span>
                                        <span className="stat-label">Saved Jobs</span>
                                    </div>
                                </div>

                                <div className="stat-card">
                                    <div className="stat-icon views">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                    </div>
                                    <div className="stat-info">
                                        <span className="stat-value">24</span>
                                        <span className="stat-label">Profile Views</span>
                                    </div>
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="dashboard-tabs">
                                <button
                                    className={`tab-btn ${activeTab === 'applications' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('applications')}
                                >
                                    My Applications
                                </button>
                                <button
                                    className={`tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('saved')}
                                >
                                    Saved Jobs
                                </button>
                            </div>

                            {/* Applications Tab */}
                            {activeTab === 'applications' && (
                                <div className="tab-content">
                                    {isLoading ? (
                                        <div className="loading-state">
                                            <div className="loading-spinner"></div>
                                            <p>Loading applications...</p>
                                        </div>
                                    ) : applications.length === 0 ? (
                                        <div className="empty-state">
                                            <span className="empty-icon">📄</span>
                                            <h3>No applications yet</h3>
                                            <p>Start applying to jobs to see them here</p>
                                            <a href="/" className="btn btn-primary">Browse Jobs</a>
                                        </div>
                                    ) : (
                                        <div className="applications-list">
                                            {applications.map(app => (
                                                <div key={app.id} className="application-card">
                                                    <div className="application-main">
                                                        <div className="application-company-logo">
                                                            {app.company.charAt(0)}
                                                        </div>
                                                        <div className="application-info">
                                                            <h3 className="application-title">{app.jobTitle}</h3>
                                                            <p className="application-company">{app.company}</p>
                                                            <span className="application-date">
                                                                Applied on {formatDate(app.appliedDate)}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="application-actions">
                                                        <span className={`status-badge ${getStatusClass(app.status)}`}>
                                                            {app.statusLabel}
                                                        </span>
                                                        <button className="btn btn-secondary btn-sm">View Details</button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Saved Jobs Tab */}
                            {activeTab === 'saved' && (
                                <div className="tab-content">
                                    {isLoading ? (
                                        <div className="loading-state">
                                            <div className="loading-spinner"></div>
                                            <p>Loading saved jobs...</p>
                                        </div>
                                    ) : savedJobs.length === 0 ? (
                                        <div className="empty-state">
                                            <span className="empty-icon">⭐</span>
                                            <h3>No saved jobs</h3>
                                            <p>Save jobs you're interested in to review later</p>
                                            <a href="/" className="btn btn-primary">Browse Jobs</a>
                                        </div>
                                    ) : (
                                        <div className="saved-jobs-list">
                                            {savedJobs.map(job => (
                                                <div key={job.id} className="saved-job-card">
                                                    <div className="saved-job-main">
                                                        <div className="saved-job-logo">
                                                            {job.company.charAt(0)}
                                                        </div>
                                                        <div className="saved-job-info">
                                                            <h3 className="saved-job-title">{job.title}</h3>
                                                            <p className="saved-job-company">{job.company}</p>
                                                            <div className="saved-job-meta">
                                                                <span className="meta-item">
                                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                                                        <circle cx="12" cy="10" r="3" />
                                                                    </svg>
                                                                    {job.location}
                                                                </span>
                                                                <span className="meta-item">{job.salary}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="saved-job-actions">
                                                        <button className="btn btn-primary btn-sm">Apply Now</button>
                                                        <button className="btn btn-ghost btn-sm">Remove</button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <aside className="dashboard-sidebar">
                            {/* Profile Completion */}
                            <div className="sidebar-card profile-card">
                                <h3 className="sidebar-title">Profile Completion</h3>
                                <div className="profile-progress">
                                    <div className="progress-circle">
                                        <svg viewBox="0 0 36 36" className="circular-chart">
                                            <path
                                                className="circle-bg"
                                                d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                                            />
                                            <path
                                                className="circle"
                                                strokeDasharray={`${profileCompletion}, 100`}
                                                d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                                            />
                                        </svg>
                                        <span className="progress-value">{profileCompletion}%</span>
                                    </div>
                                </div>
                                <ul className="profile-checklist">
                                    {profileItems.map((item, index) => (
                                        <li key={index} className={item.completed ? 'completed' : ''}>
                                            <span className="check-icon">
                                                {item.completed ? '✓' : '○'}
                                            </span>
                                            {item.label}
                                        </li>
                                    ))}
                                </ul>
                                <button className="btn btn-secondary btn-full">Complete Profile</button>
                            </div>

                            {/* Quick Actions */}
                            <div className="sidebar-card">
                                <h3 className="sidebar-title">Quick Actions</h3>
                                <div className="quick-actions">
                                    <a href="#resume" className="quick-action">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                            <polyline points="17 8 12 3 7 8" />
                                            <line x1="12" y1="3" x2="12" y2="15" />
                                        </svg>
                                        Upload Resume
                                    </a>
                                    <a href="#alerts" className="quick-action">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                                        </svg>
                                        Set Job Alerts
                                    </a>
                                    <a href="#preferences" className="quick-action">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <line x1="4" y1="21" x2="4" y2="14" />
                                            <line x1="4" y1="10" x2="4" y2="3" />
                                            <line x1="12" y1="21" x2="12" y2="12" />
                                            <line x1="12" y1="8" x2="12" y2="3" />
                                            <line x1="20" y1="21" x2="20" y2="16" />
                                            <line x1="20" y1="12" x2="20" y2="3" />
                                            <line x1="1" y1="14" x2="7" y2="14" />
                                            <line x1="9" y1="8" x2="15" y2="8" />
                                            <line x1="17" y1="16" x2="23" y2="16" />
                                        </svg>
                                        Job Preferences
                                    </a>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CandidateDashboard;
