import { Button } from '../Button';
import type { Job } from '../../data/jobs';
import './JobCard.css';

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onView: (job: Job) => void;
  onSave: (jobId: string) => void;
  onApply: (url: string) => void;
}

export const JobCard = ({ job, isSaved, onView, onSave, onApply }: JobCardProps) => {
  const getPostedText = (days: number) => {
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  return (
    <div className="job-card">
      <div className="job-card__header">
        <div className="job-card__title-section">
          <h3 className="job-card__title">{job.title}</h3>
          <span className="job-card__company">{job.company}</span>
        </div>
        <span className={`job-card__source job-card__source--${job.source.toLowerCase()}`}>
          {job.source}
        </span>
      </div>

      <div className="job-card__details">
        <div className="job-card__detail">
          <span className="job-card__label">Location:</span>
          <span className="job-card__value">{job.location} • {job.mode}</span>
        </div>
        <div className="job-card__detail">
          <span className="job-card__label">Experience:</span>
          <span className="job-card__value">{job.experience}</span>
        </div>
        <div className="job-card__detail">
          <span className="job-card__label">Salary:</span>
          <span className="job-card__value">{job.salaryRange}</span>
        </div>
      </div>

      <div className="job-card__skills">
        {job.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="job-card__skill">{skill}</span>
        ))}
        {job.skills.length > 4 && (
          <span className="job-card__skill job-card__skill--more">+{job.skills.length - 4}</span>
        )}
      </div>

      <div className="job-card__footer">
        <span className="job-card__posted">{getPostedText(job.postedDaysAgo)}</span>
        <div className="job-card__actions">
          <Button variant="secondary" size="sm" onClick={() => onView(job)}>
            View
          </Button>
          <Button
            variant={isSaved ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => onSave(job.id)}
          >
            {isSaved ? 'Saved' : 'Save'}
          </Button>
          <Button variant="primary" size="sm" onClick={() => onApply(job.applyUrl)}>
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
