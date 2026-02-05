import { useState } from 'react';
import './JobCard.css';

const JobCard = ({ job, onApply, onSave }) => {
    const [isSaved, setIsSaved] = useState(false);

    const handleSave = () => {
        setIsSaved(!isSaved);
        if (onSave) onSave(job.id, !isSaved);
    };

    const getTypeBadgeClass = (type) => {
        return `badge badge-${type}`;
    };

    return (
        <div className={`job-card ${job.featured ? 'featured' : ''}`}>
            {job.featured && (
                <div className="featured-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Featured
                </div>
            )}

            <div className="job-card-header">
                <div className="job-company-logo">
                    {job.company.charAt(0)}
                </div>
                <div className="job-meta">
                    <h3 className="job-title">{job.title}</h3>
                    <span className="job-company">{job.company}</span>
                </div>
                <button
                    className={`save-btn ${isSaved ? 'saved' : ''}`}
                    onClick={handleSave}
                    aria-label={isSaved ? 'Unsave job' : 'Save job'}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                    </svg>
                </button>
            </div>

            <div className="job-card-body">
                <p className="job-description">{job.description}</p>

                <div className="job-tags">
                    <span className={getTypeBadgeClass(job.type)}>
                        {job.type.charAt(0).toUpperCase() + job.type.slice(1)}
                    </span>
                    <span className="job-location">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                        </svg>
                        {job.location}
                    </span>
                </div>
            </div>

            <div className="job-card-footer">
                <div className="job-info">
                    <span className="job-salary">{job.salary}</span>
                    <span className="job-posted">{job.posted}</span>
                </div>
                <div className="job-actions">
                    <button className="btn btn-secondary" onClick={() => window.location.href = `#job-${job.id}`}>
                        View Details
                    </button>
                    <button className="btn btn-primary" onClick={() => onApply && onApply(job.id)}>
                        Apply Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
