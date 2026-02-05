import { useState } from 'react';
import JobCard from './JobCard';
import './JobListings.css';

const JobListings = ({ jobs, isLoading }) => {
    const [visibleCount, setVisibleCount] = useState(6);
    const [sortBy, setSortBy] = useState('newest');

    const sortedJobs = [...jobs].sort((a, b) => {
        if (sortBy === 'newest') {
            return 0; // Already sorted by newest in mock data
        }
        if (sortBy === 'featured') {
            return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        }
        return 0;
    });

    const visibleJobs = sortedJobs.slice(0, visibleCount);
    const hasMore = visibleCount < jobs.length;

    const handleLoadMore = () => {
        setVisibleCount(prev => Math.min(prev + 6, jobs.length));
    };

    const handleApply = (jobId) => {
        console.log('Applying to job:', jobId);
        // Future: Integrate with Talent Ops API
        alert('Application feature coming soon! Connect with your Talent Ops backend.');
    };

    if (isLoading) {
        return (
            <section className="jobs-section" id="jobs">
                <div className="container">
                    <div className="jobs-loading">
                        <div className="loading-spinner" />
                        <span>Loading jobs...</span>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="jobs-section" id="jobs">
            <div className="container">
                <div className="jobs-header">
                    <div className="jobs-header-left">
                        <h2 className="section-title">
                            Latest <span className="gradient-text">Opportunities</span>
                        </h2>
                        <p className="jobs-count">{jobs.length} jobs found</p>
                    </div>

                    <div className="jobs-header-right">
                        <div className="sort-wrapper">
                            <label htmlFor="sort-select">Sort by:</label>
                            <select
                                id="sort-select"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="sort-select"
                            >
                                <option value="newest">Newest First</option>
                                <option value="featured">Featured</option>
                            </select>
                        </div>
                    </div>
                </div>

                {jobs.length === 0 ? (
                    <div className="jobs-empty">
                        <div className="empty-icon">🔍</div>
                        <h3>No jobs found</h3>
                        <p>Try adjusting your search criteria or browse all categories</p>
                    </div>
                ) : (
                    <>
                        <div className="jobs-grid">
                            {visibleJobs.map((job, index) => (
                                <div
                                    key={job.id}
                                    className="job-card-wrapper"
                                    style={{ animationDelay: `${(index % 6) * 0.1}s` }}
                                >
                                    <JobCard job={job} onApply={handleApply} />
                                </div>
                            ))}
                        </div>

                        {hasMore && (
                            <div className="jobs-load-more">
                                <button className="btn btn-secondary btn-lg" onClick={handleLoadMore}>
                                    <span>Load More Jobs</span>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </button>
                                <span className="load-more-info">
                                    Showing {visibleCount} of {jobs.length} jobs
                                </span>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
};

export default JobListings;
