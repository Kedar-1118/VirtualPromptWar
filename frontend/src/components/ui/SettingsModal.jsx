import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { updateApiKey, getApiStatus } from '../../services/api';
import './SettingsModal.css';

export default function SettingsModal({ isOpen, onClose }) {
  const { t, apiStatus, setApiStatus, resetOnboarding } = useApp();
  const [apiKey, setApiKey] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSaveKey = async () => {
    if (!apiKey.trim()) return;
    setSaving(true);
    setMessage('');
    try {
      await updateApiKey(apiKey.trim());
      const status = await getApiStatus();
      setApiStatus({ configured: status.apiKeyConfigured, checked: true });
      setMessage('✅ API key saved successfully!');
      setApiKey('');
    } catch (err) {
      setMessage('❌ Failed to save API key. Is the backend running?');
    }
    setSaving(false);
  };

  const handleReset = () => {
    if (window.confirm(t('settings_reset_confirm') || 'This will clear all your data. Are you sure?')) {
      resetOnboarding();
    }
  };

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={e => e.stopPropagation()}>
        <div className="settings-header">
          <h3>{t('settings_title')}</h3>
          <button className="settings-close" onClick={onClose}>✕</button>
        </div>

        <div className="settings-section">
          <h4>{t('settings_about') || 'About Matdata'}</h4>
          <p className="settings-desc">
            Matdata is a civic education platform helping Indian citizens understand elections, voter rights, and democratic processes.
          </p>
          <span className="badge badge-gold">{t('settings_version') || 'Version 1.0.0'}</span>
        </div>

        <div className="settings-section">
          <h4>{t('settings_api_key') || 'Gemini API Key'}</h4>
          <p className="settings-desc">
            {t('settings_api_info') || 'Get your free API key at aistudio.google.com/apikey'}
          </p>
          <div className="settings-api-status">
            Status: {apiStatus.configured
              ? <span className="badge badge-green">{t('settings_api_status_ok') || 'Configured ✓'}</span>
              : <span className="badge badge-red">{t('settings_api_status_none') || 'Not Set'}</span>}
          </div>
          <div className="settings-api-form">
            <input
              type="password"
              className="input"
              placeholder={t('settings_api_placeholder') || 'Enter your Gemini API key'}
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSaveKey()}
            />
            <button className="btn btn-primary btn-sm" onClick={handleSaveKey} disabled={saving || !apiKey.trim()}>
              {saving ? '...' : (t('settings_api_save') || 'Save Key')}
            </button>
          </div>
          {message && <p className="settings-message">{message}</p>}
        </div>

        <div className="settings-section">
          <h4>{t('settings_reset') || 'Reset Onboarding'}</h4>
          <button className="btn btn-secondary btn-sm" onClick={handleReset}>
            🔄 {t('settings_reset') || 'Reset Onboarding'}
          </button>
        </div>
      </div>
    </div>
  );
}
