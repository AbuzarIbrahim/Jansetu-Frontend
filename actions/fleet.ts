import { Train, FleetSnapshot, InductionPlan, ApiResponse } from '@/lib/types';
import { mockTrains, mockFleetSnapshot, mockInductionPlans } from '@/lib/mock-data';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getFleetSnapshot(): Promise<ApiResponse<FleetSnapshot>> {
  await delay(600);
  
  return {
    data: {
      ...mockFleetSnapshot,
      lastUpdated: new Date().toISOString()
    },
    success: true,
    message: 'Fleet snapshot retrieved successfully'
  };
}

export async function getTrainDetails(trainId: string): Promise<ApiResponse<Train>> {
  await delay(400);
  
  const train = mockTrains.find(t => t.id === trainId);
  
  if (train) {
    return {
      data: train,
      success: true,
      message: 'Train details retrieved successfully'
    };
  }
  
  return {
    data: null as any,
    success: false,
    message: 'Train not found'
  };
}

export async function updateTrainStatus(trainId: string, status: Train['status']): Promise<ApiResponse<Train>> {
  await delay(800);
  
  const train = mockTrains.find(t => t.id === trainId);
  
  if (train) {
    const updatedTrain = { ...train, status };
    return {
      data: updatedTrain,
      success: true,
      message: 'Train status updated successfully'
    };
  }
  
  return {
    data: null as any,
    success: false,
    message: 'Train not found'
  };
}

export async function overrideConstraint(trainId: string, constraint: string, override: boolean): Promise<ApiResponse<Train>> {
  await delay(700);
  
  const train = mockTrains.find(t => t.id === trainId);
  
  if (train) {
    const updatedConflicts = override 
      ? train.conflicts.filter(c => c !== constraint)
      : [...train.conflicts, constraint];
    
    const updatedTrain = { ...train, conflicts: updatedConflicts };
    return {
      data: updatedTrain,
      success: true,
      message: `Constraint ${override ? 'overridden' : 'added'} successfully`
    };
  }
  
  return {
    data: null as any,
    success: false,
    message: 'Train not found'
  };
}

export async function getInductionPlans(): Promise<ApiResponse<InductionPlan[]>> {
  await delay(500);
  
  return {
    data: mockInductionPlans,
    success: true,
    message: 'Induction plans retrieved successfully'
  };
}

export async function createInductionPlan(plan: Omit<InductionPlan, 'id'>): Promise<ApiResponse<InductionPlan>> {
  await delay(900);
  
  const newPlan: InductionPlan = {
    ...plan,
    id: 'plan-' + Date.now()
  };
  
  return {
    data: newPlan,
    success: true,
    message: 'Induction plan created successfully'
  };
}