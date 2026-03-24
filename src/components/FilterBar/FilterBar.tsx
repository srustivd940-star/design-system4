import './FilterBar.css';

export interface FilterState {
  keyword: string;
  location: string;
  mode: string;
  experience: string;
  source: string;
  sort: string;
}

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const locations = ['All', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Mumbai', 'Gurgaon', 'Noida', 'Kolkata'];
const modes = ['All', 'Remote', 'Hybrid', 'Onsite'];
const experiences = ['All', 'Fresher', '0-1', '1-3', '3-5'];
const sources = ['All', 'LinkedIn', 'Naukri', 'Indeed'];
const sortOptions = [
  { value: 'latest', label: 'Latest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'salary-high', label: 'Salary: High to Low' },
  { value: 'salary-low', label: 'Salary: Low to High' },
];

export const FilterBar = ({ filters, onFilterChange }: FilterBarProps) => {
  const handleChange = (field: keyof FilterState, value: string) => {
    onFilterChange({ ...filters, [field]: value });
  };

  const handleClear = () => {
    onFilterChange({
      keyword: '',
      location: 'All',
      mode: 'All',
      experience: 'All',
      source: 'All',
      sort: 'latest',
    });
  };

  const hasActiveFilters =
    filters.keyword ||
    filters.location !== 'All' ||
    filters.mode !== 'All' ||
    filters.experience !== 'All' ||
    filters.source !== 'All';

  return (
    <div className="filter-bar">
      <div className="filter-bar__row">
        <div className="filter-bar__group filter-bar__group--keyword">
          <label className="filter-bar__label">Search</label>
          <input
            type="text"
            className="filter-bar__input"
            placeholder="Search by title or company..."
            value={filters.keyword}
            onChange={(e) => handleChange('keyword', e.target.value)}
          />
        </div>

        <div className="filter-bar__group">
          <label className="filter-bar__label">Location</label>
          <select
            className="filter-bar__select"
            value={filters.location}
            onChange={(e) => handleChange('location', e.target.value)}
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-bar__group">
          <label className="filter-bar__label">Mode</label>
          <select
            className="filter-bar__select"
            value={filters.mode}
            onChange={(e) => handleChange('mode', e.target.value)}
          >
            {modes.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-bar__group">
          <label className="filter-bar__label">Experience</label>
          <select
            className="filter-bar__select"
            value={filters.experience}
            onChange={(e) => handleChange('experience', e.target.value)}
          >
            {experiences.map((exp) => (
              <option key={exp} value={exp}>
                {exp}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-bar__group">
          <label className="filter-bar__label">Source</label>
          <select
            className="filter-bar__select"
            value={filters.source}
            onChange={(e) => handleChange('source', e.target.value)}
          >
            {sources.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-bar__group">
          <label className="filter-bar__label">Sort</label>
          <select
            className="filter-bar__select"
            value={filters.sort}
            onChange={(e) => handleChange('sort', e.target.value)}
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="filter-bar__footer">
          <button className="filter-bar__clear" onClick={handleClear}>
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
