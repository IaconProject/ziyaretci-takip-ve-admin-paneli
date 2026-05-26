import { useEffect } from 'react';

// Get or generate a persistent session ID
export function getSessionId(): string {
  let sessId = localStorage.getItem('tracker_session_id');
  if (!sessId) {
    sessId = 'sess_' + Math.random().toString(36).substring(2, 11);
    localStorage.setItem('tracker_session_id', sessId);
  }
  return sessId;
}

// Global logger trigger to easily write tracking events
export async function trackPage(path: string, title: string) {
  const sessionId = getSessionId();
  try {
    const res = await fetch('/api/track', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sessionId,
        path,
        title,
      }),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.warn('Tracking failed:', error);
  }
}

interface TrackerProps {
  currentPath: string;
  pageTitle: string;
}

export function VisitorTracker({ currentPath, pageTitle }: TrackerProps) {
  useEffect(() => {
    trackPage(currentPath, pageTitle);
  }, [currentPath, pageTitle]);

  return null;
}
