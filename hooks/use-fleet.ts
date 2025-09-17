'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getFleetSnapshot,
  getTrainDetails,
  updateTrainStatus,
  overrideConstraint,
  getInductionPlans,
  createInductionPlan
} from '@/actions/fleet';
import { Train, InductionPlan } from '@/lib/types';

export function useFleetSnapshot() {
  return useQuery({
    queryKey: ['fleet', 'snapshot'],
    queryFn: getFleetSnapshot,
    refetchInterval: 30000, // Refresh every 30 seconds
    staleTime: 10000, // Consider data stale after 10 seconds
  });
}

export function useTrainDetails(trainId: string) {
  return useQuery({
    queryKey: ['fleet', 'train', trainId],
    queryFn: () => getTrainDetails(trainId),
    enabled: !!trainId,
  });
}

export function useUpdateTrainStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ trainId, status }: { trainId: string; status: Train['status'] }) =>
      updateTrainStatus(trainId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fleet'] });
    },
  });
}

export function useOverrideConstraint() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ trainId, constraint, override }: { trainId: string; constraint: string; override: boolean }) =>
      overrideConstraint(trainId, constraint, override),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fleet'] });
    },
  });
}

export function useInductionPlans() {
  return useQuery({
    queryKey: ['fleet', 'induction-plans'],
    queryFn: getInductionPlans,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useCreateInductionPlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (plan: Omit<InductionPlan, 'id'>) => createInductionPlan(plan),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fleet', 'induction-plans'] });
    },
  });
}