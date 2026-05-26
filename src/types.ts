export interface PageVisit {
  path: string;
  title: string;
  timestamp: string;
}

export interface VisitorSession {
  id: string; // Dynamic unique log id
  sessionId: string; // Identifier for the session
  ip: string;
  country: string;
  countryCode: string;
  city: string;
  region: string;
  isp: string;
  deviceBrand: string;
  deviceModel: string;
  deviceType: 'desktop' | 'mobile' | 'tablet' | 'unknown';
  osName: string;
  osVersion: string;
  browserName: string;
  browserVersion: string;
  userAgent: string;
  createdAt: string;
  updatedAt: string;
  pages: PageVisit[];
}

export interface DashboardStats {
  totalVisits: number;
  uniqueVisitors: number;
  devices: { name: string; count: number }[];
  deviceTypes: { name: string; count: number }[];
  cities: { name: string; count: number }[];
  isps: { name: string; count: number }[];
  browsers: { name: string; count: number }[];
  recentSessions: VisitorSession[];
}
