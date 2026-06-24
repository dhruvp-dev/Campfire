import type { AnalyticsEvent } from '../types';

export const trackEvent = (event: string, properties?: Record<string, any>) => {
  const analyticsEvent: AnalyticsEvent = {
    event,
    timestamp: new Date().toISOString(),
    properties,
  };

  // Log in a beautiful styled console group for demonstration
  console.groupCollapsed(
    `🔥 %c[Analytics] %c${event}`,
    'color: #E65F2B; font-weight: bold;',
    'color: #181816; font-weight: normal;'
  );
  console.log('Timestamp:', analyticsEvent.timestamp);
  if (properties) {
    console.log('Properties:', properties);
  }
  console.groupEnd();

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
  } catch (e) {
    return [];
  }
};
