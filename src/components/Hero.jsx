import SearchBar from './SearchBar';
import JobFilters from './JobFilters';
import './Hero.css';

const Hero = ({
    keyword,
    location,
    category,
    categories,
    jobTypes,
    activeTypes,
    onSearch,
    onTypeToggle,
    jobCount
}) => {
    return (
        <section className="hero">
            {/* Background Effects */}
            <div className="hero-bg">
                <div className="hero-gradient"></div>
                <div className="hero-grid"></div>
                <div className="hero-glow"></div>
            </div>

            <div className="container">
                <div className="hero-content">
                    {/* Badge */}
                    <div className="hero-badge">
                        <span className="badge-dot"></span>
                        <span>{jobCount}+ Active Job Listings</span>
                    </div>

                    {/* Title */}
                    <h1 className="hero-title">
                        Find Your <span className="gradient-text">Dream Career</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="hero-subtitle">
                        Discover thousands of job opportunities with all the information you need.
                        Your future starts here.
                    </p>

                    {/* Search Bar */}
                    <div className="hero-search">
                        <SearchBar
                            keyword={keyword}
                            location={location}
                            category={category}
                            categories={categories}
                            onSearch={onSearch}
                        />
                    </div>

                    {/* Job Type Filters */}
                    <div className="hero-filters">
                        <JobFilters
                            jobTypes={jobTypes}
                            activeTypes={activeTypes}
                            onToggle={onTypeToggle}
                        />
                    </div>

                    {/* Stats */}
                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-value">500+</span>
                            <span className="stat-label">Companies</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-value">10K+</span>
                            <span className="stat-label">Job Listings</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-value">50K+</span>
                            <span className="stat-label">Candidates</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="scroll-indicator">
                <div className="scroll-mouse">
                    <div className="scroll-wheel"></div>
                </div>
                <span>Scroll to explore</span>
            </div>
        </section>
    );
};

export default Hero;
