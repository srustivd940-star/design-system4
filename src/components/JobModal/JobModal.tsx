import { Button } from '../Button';
import type { Job } from '../../data/jobs';
import './JobModal.css';

interface JobModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
  onApply: (url: string) => void;
}

export const JobModal = ({ job, isOpen, onClose, onApply }: JobModalProps) => {
  if (!isOpen || !job) return null;

  const getPostedText = (days: number) => {
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  return (
    <div className="job-modal__overlay" onClick={onClose}>
      <div className="job-modal" onClick={(e) => e.stopPropagation()}>
        <div className="job-modal__header">
          <div className="job-modal__title-section">
            <h2 className="job-modal__title">{job.title}</h2>
            <span className="job-modal__company">{job.company}</span>
          </div>
          <button className="job-modal__close" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>

        <div className="job-modal__content">
          <div className="job-modal__meta">
            <div className="job-modal__meta-item">
              <span className="job-modal__meta-label">Location:</span>
              <span className="job-modal__meta-value">{job.location}</span>
            </div>
            <div className="job-modal__meta-item">
              <span className="job-modal__meta-label">Mode:</span>
              <span className="job-modal__meta-value">{job.mode}</span>
            </div>
            <div className="job-modal__meta-item">
              <span className="job-modal__meta-label">Experience:</span>
              <span className="job-modal__meta-value">{job.experience}</span>
            </div>
            <div className="job-modal__meta-item">
              <span className="job-modal__meta-label">Salary:</span>
              <span className="job-modal__meta-value">{job.salaryRange}</span>
            </div>
            <div className="job-modal__meta-item">
              <span className="job-modal__meta-label">Source:</span>
              <span className="job-modal__meta-value">{job.source}</span>
            </div>
            <div className="job-modal__meta-item">
              <span className="job-modal__meta-label">Posted:</span>
              <span className="job-modal__meta-value">{getPostedText(job.postedDaysAgo)}</span>
            </div>
          </div>

          <div className="job-modal__section">
            <h3 className="job-modal__section-title">Description</h3>
            <p className="job-modal__description">{job.description}</p>
          </div>

          <div className="job-modal__section">
            <h3 className="job-modal__section-title">Required Skills</h3>
            <div className="job-modal__skills">
              {job.skills.map((skill) => (
                <span key={skill} className="job-modal__skill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="job-modal__footer">
          <Button variant="secondary" size="md" onClick={onClose}>
            Close
          </Button>
          <Button variant="primary" size="md" onClick={() => onApply(job.applyUrl)}>
            Apply Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default JobModal;
