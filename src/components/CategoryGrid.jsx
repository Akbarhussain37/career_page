import './CategoryGrid.css';

const CategoryGrid = ({ categories, activeCategory, onSelect }) => {
    return (
        <section id="categories" className="categories-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Browse by Category</h2>
                    <p className="section-subtitle">
                        Explore opportunities across different industries and roles
                    </p>
                </div>

                <div className="category-grid">
                    {categories.map((cat, index) => (
                        <button
                            key={cat.id}
                            className={`category-card ${activeCategory === cat.id ? 'active' : ''}`}
                            onClick={() => onSelect(cat.id)}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="category-icon">{cat.icon}</div>
                            <div className="category-info">
                                <h3 className="category-name">{cat.name}</h3>
                                <span className="category-count">{cat.count} jobs</span>
                            </div>
                            <svg
                                className="category-arrow"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoryGrid;
