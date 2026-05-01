import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { t as translate } from '../i18n/translations';

const AppContext = createContext(null);

const generateSessionId = () => 'matdata_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);

const defaultUser = {
  sessionId: '',
  name: '',
  state: 'Maharashtra',
  age: null,
  isEligible: false,
  isRegistered: 'unknown',
  eligibilityStatus: 'not-eligible',
  onboardingComplete: false,
};

export function AppProvider({ children }) {
  const [user, setUserState] = useState(() => {
    try {
      const stored = localStorage.getItem('matdata_user');
      if (stored) return JSON.parse(stored);
    } catch {}
    return { ...defaultUser, sessionId: generateSessionId() };
  });

  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('matdata_lang') || 'en';
  });

  const [apiStatus, setApiStatus] = useState({ configured: false, checked: false });
  const [chatPrefill, setChatPrefill] = useState('');

  // Persist user to localStorage
  useEffect(() => {
    localStorage.setItem('matdata_user', JSON.stringify(user));
  }, [user]);

  // Persist language
  useEffect(() => {
    localStorage.setItem('matdata_lang', language);
  }, [language]);

  // Check API status on mount
  useEffect(() => {
    const checkApi = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const res = await fetch(`${apiUrl}/settings/status`);
        const data = await res.json();
        setApiStatus({ configured: data.apiKeyConfigured, checked: true });
      } catch {
        setApiStatus({ configured: false, checked: true });
      }
    };
    checkApi();
  }, []);

  const setUser = useCallback((updates) => {
    setUserState(prev => ({ ...prev, ...updates }));
  }, []);

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang);
  }, []);

  const t = useCallback((key, params = {}) => {
    return translate(key, language, { ...params, state: params.state || user.state });
  }, [language, user.state]);

  const resetOnboarding = useCallback(() => {
    const newUser = { ...defaultUser, sessionId: generateSessionId() };
    setUserState(newUser);
    localStorage.removeItem('matdata_user');
    localStorage.removeItem('matdata_tracker');
    localStorage.removeItem('matdata_learning');
    window.location.reload();
  }, []);

  const value = {
    user, setUser,
    language, setLanguage,
    t,
    apiStatus, setApiStatus,
    chatPrefill, setChatPrefill,
    resetOnboarding,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
