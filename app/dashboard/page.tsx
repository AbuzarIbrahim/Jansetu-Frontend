'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, RefreshCw } from 'lucide-react';
import { useFleetSnapshot } from '@/hooks/use-fleet';
import { Train } from '@/lib/types';
import { FleetTable } from '@/components/dashboard/fleet-table';
import { FleetStats } from '@/components/dashboard/fleet-stats';
import { TrainDetailDrawer } from '@/components/dashboard/train-detail-drawer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const [selectedTrain, setSelectedTrain] = useState<Train | null>(null);
  const { data: fleetData, isLoading, error, refetch, isFetching } = useFleetSnapshot();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading fleet snapshot...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">Failed to load fleet data</p>
          <Button onClick={() => refetch()} variant="outline">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (!fleetData?.data) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-muted-foreground">No fleet data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold tracking-tight">Fleet Snapshot</h1>
            <p className="text-xs text-muted-foreground">
              Last updated: {new Date(fleetData.data.lastUpdated).toLocaleString()}
            </p>
          </div>
          <Button
            onClick={() => refetch()}
            disabled={isFetching}
            variant="outline"
            className="compact-btn gap-1"
          >
            <RefreshCw className={`h-3 w-3 ${isFetching ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {/* Stats */}
        <FleetStats fleetData={fleetData.data} />

        {/* Fleet Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Train Fleet Overview</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <FleetTable
              trains={fleetData.data.trains}
              onTrainSelect={setSelectedTrain}
            />
          </CardContent>
        </Card>
      </motion.div>

      {/* Train Detail Drawer */}
      <TrainDetailDrawer
        train={selectedTrain}
        onClose={() => setSelectedTrain(null)}
      />
    </div>
  );
}