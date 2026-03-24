import { useState, useMemo } from 'react';
import { JobCard } from '../components/JobCard';
import { JobModal } from '../components/JobModal';
import { FilterBar, type FilterState } from '../components/FilterBar';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { jobs, type Job } from '../data/jobs';
import '../styles/dashboard.css';

const initialFilters: FilterState = {
  keyword: '',
  location: 'All',
  mode: 'All',
  experience: 'All',
  source: 'All',
  sort: 'latest',
};

export const Dashboard = () => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { savedJobIds, toggleSave } = useSavedJobs();

  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    // Keyword filter
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase();
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(keyword) ||
          job.company.toLowerCase().includes(keyword) ||
          job.skills.some((skill) => skill.toLowerCase().includes(keyword))
      );
    }

    // Location filter
    if (filters.location !== 'All') {
      result = result.filter((job) => job.location === filters.location);
    }

    // Mode filter
    if (filters.mode !== 'All') {
      result = result.filter((job) => job.mode === filters.mode);
    }

    // Experience filter
    if (filters.experience !== 'All') {
      result = result.filter((job) => job.experience === filters.experience);
    }

    // Source filter
    if (filters.source !== 'All') {
      result = result.filter((job) => job.source === filters.source);
    }

    // Sort
    switch (filters.sort) {
      case 'latest':
        result.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
        break;
      case 'oldest':
        result.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo);
        break;
      case 'salary-high':
        // Simple sort by experience level as proxy for salary
        result.sort((a, b) => {
          const expOrder = { 'Fresher': 1, '0-1': 2, '1-3': 3, '3-5': 4 };
          return expOrder[b.experience] - expOrder[a.experience];
        });
        break;
      case 'salary-low':
        result.sort((a, b) => {
          const expOrder = { 'Fresher': 1, '0-1': 2, '1-3': 3, '3-5': 4 };
          return expOrder[a.experience] - expOrder[b.experience];
        });
        break;
    }

    return result;
  }, [filters]);

  const handleView = (job: Job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedJob(null);
  };

  const handleApply = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="dashboard">
      <div className="dashboard__container">
        <div className="dashboard__header">
          <h1 className="dashboard__title">Dashboard</h1>
          <p className="dashboard__subtitle">
            {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <FilterBar filters={filters} onFilterChange={setFilters} />

        {filteredJobs.length === 0 ? (
          <div className="dashboard__empty">
            <p className="dashboard__empty-message">No jobs match your search.</p>
          </div>
        ) : (
          <div className="dashboard__jobs">
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={savedJobIds.includes(job.id)}
                onView={handleView}
                onSave={toggleSave}
                onApply={handleApply}
              />
            ))}
          </div>
        )}
      </div>

      <JobModal
        job={selectedJob}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onApply={handleApply}
      />
    </div>
  );
};

export default Dashboard;
