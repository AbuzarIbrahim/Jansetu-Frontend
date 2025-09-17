export interface Train {
  id: string;
  name: string;
  depot: string;
  location: string;
  status: 'operational' | 'maintenance' | 'standby' | 'conflict';
  aiScore: number;
  reliability: number;
  priority: 'high' | 'medium' | 'low';
  conflicts: string[];
  reason: string;
  explanation: string;
  lastMaintenance: string;
  nextInspection: string;
  capacity: number;
  route?: string;
  operator?: string;
  overdueMaintenanceHours?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'supervisor' | 'admin' | 'operator';
  avatar?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface FleetSnapshot {
  trains: Train[];
  lastUpdated: string;
  totalTrains: number;
  operational: number;
  maintenance: number;
  conflicts: number;
}

export interface InductionPlan {
  id: string;
  trainId: string;
  scheduledDate: string;
  priority: 'high' | 'medium' | 'low';
  estimatedDuration: number;
  prerequisites: string[];
  conflicts: string[];
  aiRecommendation: number;
}

export type Theme = 'light' | 'dark' | 'black';

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
}