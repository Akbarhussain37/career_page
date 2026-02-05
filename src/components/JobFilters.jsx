import './JobFilters.css';

const JobFilters = ({ jobTypes = [], activeTypes = [], onToggle }) => {
    const getTypeIcon = (typeId) => {
        const icons = {
            fulltime: '🕐',
            parttime: '⏰',
            intern: '🎓',
            contract: '📄',
            temporary: '⏳',
            volunteer: '🤝',
        };
        return icons[typeId] || '💼';
    };

    return (
        <div className="job-filters">
            <div className="filters-label">Filter by type:</div>
            <div className="filters-list">
                {jobTypes.map(type => (
                    <button
                        key={type.id}
                        className={`pill ${activeTypes.includes(type.id) ? 'active' : ''}`}
                        onClick={() => onToggle(type.id)}
                    >
                        <span className="pill-icon">{getTypeIcon(type.id)}</span>
                        <span>{type.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default JobFilters;
