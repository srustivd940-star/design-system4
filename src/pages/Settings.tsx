import { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import '../styles/settings.css';

const STORAGE_KEY = 'job-notification-tracker-preferences';

export interface Preferences {
  keywords: string;
  locations: string;
  workMode: string;
  experience: string;
}

export const Settings = () => {
  const [preferences, setPreferences] = useState<Preferences>({
    keywords: '',
    locations: '',
    workMode: '',
    experience: '',
  });
  const [isSaved, setIsSaved] = useState(false);

  // Load preferences from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setPreferences(parsed);
      }
    } catch (error) {
      console.error('Failed to load preferences:', error);
    }
  }, []);

  const handleChange = (field: keyof Preferences, value: string) => {
    setPreferences((prev) => ({ ...prev, [field]: value }));
    setIsSaved(false);
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (error) {
      console.error('Failed to save preferences:', error);
    }
  };

  return (
    <div className="settings">
      <div className="settings__container">
        <h1 className="settings__title">Preferences</h1>
        <p className="settings__subtitle">
          Configure your job search preferences. These settings will be used to match you with relevant opportunities.
        </p>

        <div className="settings__grid">
          <Card className="settings__card">
            <h2 className="settings__section-title">Role Keywords</h2>
            <p className="settings__section-description">
              Enter job titles, skills, or keywords you are looking for.
            </p>
            <Input
              label="Keywords"
              placeholder="e.g., Product Manager, React, UX Design"
              value={preferences.keywords}
              onChange={(value) => handleChange('keywords', value)}
            />
          </Card>

          <Card className="settings__card">
            <h2 className="settings__section-title">Preferred Locations</h2>
            <p className="settings__section-description">
              Specify cities, regions, or countries where you want to work.
            </p>
            <Input
              label="Locations"
              placeholder="e.g., San Francisco, Remote, London"
              value={preferences.locations}
              onChange={(value) => handleChange('locations', value)}
            />
          </Card>

          <Card className="settings__card">
            <h2 className="settings__section-title">Work Mode</h2>
            <p className="settings__section-description">
              Select your preferred work arrangement.
            </p>
            <div className="settings__options">
              <label className="settings__option">
                <input
                  type="radio"
                  name="workMode"
                  value="remote"
                  checked={preferences.workMode === 'remote'}
                  onChange={(e) => handleChange('workMode', e.target.value)}
                />
                <span>Remote</span>
              </label>
              <label className="settings__option">
                <input
                  type="radio"
                  name="workMode"
                  value="hybrid"
                  checked={preferences.workMode === 'hybrid'}
                  onChange={(e) => handleChange('workMode', e.target.value)}
                />
                <span>Hybrid</span>
              </label>
              <label className="settings__option">
                <input
                  type="radio"
                  name="workMode"
                  value="onsite"
                  checked={preferences.workMode === 'onsite'}
                  onChange={(e) => handleChange('workMode', e.target.value)}
                />
                <span>Onsite</span>
              </label>
            </div>
          </Card>

          <Card className="settings__card">
            <h2 className="settings__section-title">Experience Level</h2>
            <p className="settings__section-description">
              Select your current experience level.
            </p>
            <div className="settings__options">
              <label className="settings__option">
                <input
                  type="radio"
                  name="experience"
                  value="entry"
                  checked={preferences.experience === 'entry'}
                  onChange={(e) => handleChange('experience', e.target.value)}
                />
                <span>Entry Level</span>
              </label>
              <label className="settings__option">
                <input
                  type="radio"
                  name="experience"
                  value="mid"
                  checked={preferences.experience === 'mid'}
                  onChange={(e) => handleChange('experience', e.target.value)}
                />
                <span>Mid Level</span>
              </label>
              <label className="settings__option">
                <input
                  type="radio"
                  name="experience"
                  value="senior"
                  checked={preferences.experience === 'senior'}
                  onChange={(e) => handleChange('experience', e.target.value)}
                />
                <span>Senior Level</span>
              </label>
            </div>
          </Card>
        </div>

        <div className="settings__actions">
          {isSaved && (
            <span className="settings__saved-message">Preferences saved!</span>
          )}
          <Button variant="primary" size="lg" onClick={handleSave}>
            Save Preferences
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
