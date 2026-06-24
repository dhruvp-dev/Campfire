import type { AnalyticsEvent } from '../types';

export const trackEvent = (event: string, properties?: Record<string, any>) => {
  const analyticsEvent: AnalyticsEvent = {
    event,
    timestamp: new Date().toISOString(),
    properties,
  };

  // Save event history to a local array in sessionStorage for demo tracking
  try {
    const history = JSON.parse(sessionStorage.getItem('campfire_analytics_history') || '[]');
    history.push(analyticsEvent);
    sessionStorage.setItem('campfire_analytics_history', JSON.stringify(history));
  } catch (e) {
    console.error('Failed to log event history:', e);
  }
};

export const getAnalyticsHistory = (): AnalyticsEvent[] => {
  try {
    return JSON.parse(sessionStorage.getItem('campfire_analytics_history') || '[]');
  } catch {
    return [];
  }
};
