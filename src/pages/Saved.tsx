import { useState, useMemo } from 'react';
import { JobCard } from '../components/JobCard';
import { JobModal } from '../components/JobModal';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { jobs, type Job } from '../data/jobs';
import '../styles/saved.css';

export const Saved = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { savedJobIds, toggleSave } = useSavedJobs();

  const savedJobs = useMemo(() => {
    return jobs.filter((job) => savedJobIds.includes(job.id));
  }, [savedJobIds]);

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

  const handleSave = (jobId: string) => {
    toggleSave(jobId);
  };

  return (
    <div className="saved">
      <div className="saved__container">
        <div className="saved__header">
          <h1 className="saved__title">Saved Jobs</h1>
          <p className="saved__subtitle">
            {savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved
          </p>
        </div>

        {savedJobs.length === 0 ? (
          <div className="saved__empty">
            <div className="saved__empty-content">
              <h2 className="saved__empty-title">No saved jobs yet</h2>
              <p className="saved__empty-message">
                Jobs you save from the dashboard will appear here. 
                Save jobs you're interested in to track them easily.
              </p>
            </div>
          </div>
        ) : (
          <div className="saved__jobs">
            {savedJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={true}
                onView={handleView}
                onSave={handleSave}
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

export default Saved;
