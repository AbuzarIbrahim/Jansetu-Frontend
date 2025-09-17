import { Train, User, FleetSnapshot, InductionPlan } from './types';

export const mockUser: User = {
  id: '1',
  name: 'Rajesh Kumar',
  email: 'rajesh@kochimetro.com',
  role: 'supervisor',
  avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=100&h=100&fit=crop&crop=face'
};

export const mockTrains: Train[] = [
  {
    id: 'KM-001',
    name: 'Metro Express 1',
    depot: 'Aluva Depot',
    location: 'Platform 2, Aluva',
    status: 'operational',
    aiScore: 94,
    reliability: 96,
    priority: 'high',
    conflicts: [],
    reason: 'Optimal operational status with high reliability metrics',
    explanation: 'This train has consistent performance history with minimal downtime. AI recommends continued operation with scheduled maintenance in 72 hours.',
    lastMaintenance: '2024-01-10T08:30:00Z',
    nextInspection: '2024-01-17T14:00:00Z',
    capacity: 1200,
    route: 'Aluva-Kochi',
    operator: 'Operator A'
  },
  {
    id: 'KM-002',
    name: 'Metro Express 2',
    depot: 'Muttom Depot',
    location: 'Platform 1, Kochi',
    status: 'conflict',
    aiScore: 67,
    reliability: 72,
    priority: 'high',
    conflicts: ['Brake system alert', 'Overdue maintenance'],
    reason: 'Multiple system alerts requiring immediate attention',
    explanation: 'Brake system showing early warning signs. Overdue for scheduled maintenance by 12 hours. AI recommends immediate inspection before next service.',
    lastMaintenance: '2023-12-28T16:45:00Z',
    nextInspection: '2024-01-15T09:00:00Z',
    capacity: 1200,
    route: 'Kochi-Ernakulam',
    operator: 'Operator B',
    overdueMaintenanceHours: 12
  },
  {
    id: 'KM-003',
    name: 'Metro Express 3',
    depot: 'Aluva Depot',
    location: 'Maintenance Bay 3',
    status: 'maintenance',
    aiScore: 45,
    reliability: 55,
    priority: 'medium',
    conflicts: ['Scheduled maintenance in progress'],
    reason: 'Undergoing scheduled quarterly maintenance',
    explanation: 'Currently in maintenance cycle. Expected completion in 6 hours. All safety systems being updated and calibrated.',
    lastMaintenance: '2024-01-14T06:00:00Z',
    nextInspection: '2024-01-21T10:00:00Z',
    capacity: 1200,
    route: 'Reserved',
    operator: 'Maintenance Team'
  },
  {
    id: 'KM-004',
    name: 'Metro Express 4',
    depot: 'Kochi Depot',
    location: 'Platform 3, Ernakulam',
    status: 'operational',
    aiScore: 89,
    reliability: 91,
    priority: 'medium',
    conflicts: [],
    reason: 'Good operational status with minor optimization opportunities',
    explanation: 'Performing well within normal parameters. AI suggests route optimization could improve efficiency by 8%.',
    lastMaintenance: '2024-01-08T12:15:00Z',
    nextInspection: '2024-01-16T15:30:00Z',
    capacity: 1200,
    route: 'Ernakulam-Aluva',
    operator: 'Operator C'
  },
  {
    id: 'KM-005',
    name: 'Metro Express 5',
    depot: 'Muttom Depot',
    location: 'Standby Bay 1',
    status: 'standby',
    aiScore: 78,
    reliability: 82,
    priority: 'low',
    conflicts: [],
    reason: 'Reserve unit on standby for peak hour deployment',
    explanation: 'Maintained in ready state for emergency deployment. All systems operational, awaiting scheduling decision.',
    lastMaintenance: '2024-01-12T14:20:00Z',
    nextInspection: '2024-01-19T11:00:00Z',
    capacity: 1200,
    route: 'Standby',
    operator: 'Standby Team'
  }
];

export const mockFleetSnapshot: FleetSnapshot = {
  trains: mockTrains,
  lastUpdated: new Date().toISOString(),
  totalTrains: 5,
  operational: 2,
  maintenance: 1,
  conflicts: 2
};

export const mockInductionPlans: InductionPlan[] = [
  {
    id: 'plan-001',
    trainId: 'KM-002',
    scheduledDate: '2024-01-15T09:00:00Z',
    priority: 'high',
    estimatedDuration: 240, // minutes
    prerequisites: ['Brake inspection', 'Safety system check'],
    conflicts: ['Operator availability', 'Bay scheduling'],
    aiRecommendation: 95
  }
];