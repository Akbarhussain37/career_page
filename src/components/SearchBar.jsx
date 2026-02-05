import './SearchBar.css';

const SearchBar = ({ keyword, location, category, onSearch, categories }) => {
    return (
        <div className="search-bar">
            <div className="search-field">
                <div className="search-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>
                </div>
                <input
                    type="text"
                    placeholder="Job title, keywords, or company"
                    value={keyword}
                    onChange={(e) => onSearch('keyword', e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="search-divider" />

            <div className="search-field">
                <div className="search-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                    </svg>
                </div>
                <input
                    type="text"
                    placeholder="City, state, or remote"
                    value={location}
                    onChange={(e) => onSearch('location', e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="search-divider" />

            <div className="search-field">
                <div className="search-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                </div>
                <select
                    value={category}
                    onChange={(e) => onSearch('category', e.target.value)}
                    className="search-select"
                >
                    <option value="all">All Categories</option>
                    {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>
            </div>

            <button className="search-btn" onClick={() => onSearch('submit')}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                </svg>
                <span>Search</span>
            </button>
        </div>
    );
};

export default SearchBar;
