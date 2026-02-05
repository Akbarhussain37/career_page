// Mock job data for demonstration
// Replace with actual API calls to Talent Ops backend

export const jobCategories = [
    { id: 'engineering', name: 'Engineering', icon: '⚙️', count: 24 },
    { id: 'design', name: 'Design', icon: '🎨', count: 12 },
    { id: 'marketing', name: 'Marketing', icon: '📣', count: 18 },
    { id: 'sales', name: 'Sales', icon: '💼', count: 15 },
    { id: 'product', name: 'Product', icon: '📦', count: 8 },
    { id: 'hr', name: 'Human Resources', icon: '👥', count: 6 },
    { id: 'finance', name: 'Finance', icon: '💰', count: 9 },
    { id: 'operations', name: 'Operations', icon: '🔧', count: 11 },
    { id: 'customer-success', name: 'Customer Success', icon: '🌟', count: 14 },
    { id: 'data', name: 'Data & Analytics', icon: '📊', count: 7 },
    { id: 'legal', name: 'Legal', icon: '⚖️', count: 3 },
    { id: 'admin', name: 'Administration', icon: '📋', count: 5 },
];

export const jobTypes = [
    { id: 'fulltime', name: 'Full Time', color: 'fulltime' },
    { id: 'parttime', name: 'Part Time', color: 'parttime' },
    { id: 'intern', name: 'Intern', color: 'intern' },
    { id: 'contract', name: 'Contract', color: 'contract' },
    { id: 'temporary', name: 'Temporary', color: 'temporary' },
    { id: 'volunteer', name: 'Volunteer', color: 'volunteer' },
];

export const locations = [
    'Remote',
    'New York, NY',
    'San Francisco, CA',
    'Los Angeles, CA',
    'Chicago, IL',
    'Austin, TX',
    'Seattle, WA',
    'Boston, MA',
    'Denver, CO',
    'Atlanta, GA',
];

export const jobs = [
    {
        id: 1,
        title: 'Senior Frontend Engineer',
        company: 'TalentOps Inc.',
        category: 'engineering',
        type: 'fulltime',
        location: 'San Francisco, CA',
        salary: '$150,000 - $200,000',
        posted: '2 days ago',
        description: 'We are looking for a Senior Frontend Engineer to join our growing team. You will be responsible for building and maintaining our web applications.',
        requirements: ['5+ years React experience', 'TypeScript proficiency', 'CSS/SASS expertise'],
        featured: true,
    },
    {
        id: 2,
        title: 'Product Designer',
        company: 'TalentOps Inc.',
        category: 'design',
        type: 'fulltime',
        location: 'Remote',
        salary: '$120,000 - $160,000',
        posted: '3 days ago',
        description: 'Join our design team to create beautiful, intuitive experiences for our users.',
        requirements: ['3+ years product design', 'Figma expertise', 'User research skills'],
        featured: true,
    },
    {
        id: 3,
        title: 'Marketing Intern',
        company: 'TalentOps Inc.',
        category: 'marketing',
        type: 'intern',
        location: 'New York, NY',
        salary: '$25/hour',
        posted: '1 day ago',
        description: 'Great opportunity for students to gain hands-on marketing experience.',
        requirements: ['Currently enrolled in university', 'Strong communication skills', 'Social media savvy'],
        featured: false,
    },
    {
        id: 4,
        title: 'Sales Development Representative',
        company: 'TalentOps Inc.',
        category: 'sales',
        type: 'fulltime',
        location: 'Chicago, IL',
        salary: '$60,000 - $80,000 + Commission',
        posted: '5 days ago',
        description: 'Drive new business opportunities and build relationships with potential clients.',
        requirements: ['1+ years sales experience', 'CRM proficiency', 'Excellent phone skills'],
        featured: false,
    },
    {
        id: 5,
        title: 'Backend Engineer',
        company: 'TalentOps Inc.',
        category: 'engineering',
        type: 'fulltime',
        location: 'Austin, TX',
        salary: '$140,000 - $180,000',
        posted: '1 week ago',
        description: 'Build and scale our backend infrastructure to support millions of users.',
        requirements: ['Node.js/Python expertise', 'Database design', 'AWS/GCP experience'],
        featured: true,
    },
    {
        id: 6,
        title: 'HR Coordinator',
        company: 'TalentOps Inc.',
        category: 'hr',
        type: 'parttime',
        location: 'Remote',
        salary: '$35/hour',
        posted: '4 days ago',
        description: 'Support our HR team with administrative tasks and employee onboarding.',
        requirements: ['2+ years HR experience', 'HRIS knowledge', 'Excellent organization'],
        featured: false,
    },
    {
        id: 7,
        title: 'Data Analyst',
        company: 'TalentOps Inc.',
        category: 'data',
        type: 'contract',
        location: 'Seattle, WA',
        salary: '$75/hour',
        posted: '6 days ago',
        description: 'Analyze data to provide insights that drive business decisions.',
        requirements: ['SQL expertise', 'Python/R', 'Data visualization'],
        featured: false,
    },
    {
        id: 8,
        title: 'Customer Success Manager',
        company: 'TalentOps Inc.',
        category: 'customer-success',
        type: 'fulltime',
        location: 'Boston, MA',
        salary: '$90,000 - $120,000',
        posted: '3 days ago',
        description: 'Ensure our customers achieve their goals and get maximum value from our platform.',
        requirements: ['3+ years CSM experience', 'SaaS background', 'Strategic thinking'],
        featured: true,
    },
    {
        id: 9,
        title: 'UX Researcher',
        company: 'TalentOps Inc.',
        category: 'design',
        type: 'fulltime',
        location: 'Remote',
        salary: '$110,000 - $140,000',
        posted: '1 week ago',
        description: 'Lead user research initiatives to inform product decisions.',
        requirements: ['5+ years UX research', 'Mixed methods expertise', 'Stakeholder management'],
        featured: false,
    },
    {
        id: 10,
        title: 'Financial Analyst',
        company: 'TalentOps Inc.',
        category: 'finance',
        type: 'fulltime',
        location: 'Denver, CO',
        salary: '$85,000 - $110,000',
        posted: '2 weeks ago',
        description: 'Support financial planning and analysis for the organization.',
        requirements: ['3+ years finance experience', 'Excel/modeling skills', 'CPA preferred'],
        featured: false,
    },
    {
        id: 11,
        title: 'DevOps Engineer',
        company: 'TalentOps Inc.',
        category: 'engineering',
        type: 'fulltime',
        location: 'Remote',
        salary: '$130,000 - $170,000',
        posted: '4 days ago',
        description: 'Build and maintain our CI/CD pipelines and cloud infrastructure.',
        requirements: ['Kubernetes expertise', 'Terraform/IaC', 'Linux administration'],
        featured: false,
    },
    {
        id: 12,
        title: 'Content Marketing Specialist',
        company: 'TalentOps Inc.',
        category: 'marketing',
        type: 'fulltime',
        location: 'Los Angeles, CA',
        salary: '$70,000 - $90,000',
        posted: '5 days ago',
        description: 'Create compelling content that drives engagement and conversions.',
        requirements: ['3+ years content creation', 'SEO knowledge', 'B2B experience'],
        featured: false,
    },
];

// API-like functions for future integration
export const fetchJobs = async (filters = {}) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    let filteredJobs = [...jobs];

    if (filters.keyword) {
        const keyword = filters.keyword.toLowerCase();
        filteredJobs = filteredJobs.filter(job =>
            job.title.toLowerCase().includes(keyword) ||
            job.description.toLowerCase().includes(keyword)
        );
    }

    if (filters.location && filters.location !== 'all') {
        filteredJobs = filteredJobs.filter(job =>
            job.location.toLowerCase().includes(filters.location.toLowerCase())
        );
    }

    if (filters.category && filters.category !== 'all') {
        filteredJobs = filteredJobs.filter(job => job.category === filters.category);
    }

    if (filters.types && filters.types.length > 0) {
        filteredJobs = filteredJobs.filter(job => filters.types.includes(job.type));
    }

    return filteredJobs;
};

export const fetchCategories = async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return jobCategories;
};

export const fetchJobById = async (id) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return jobs.find(job => job.id === id);
};
