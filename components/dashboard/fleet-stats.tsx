'use client';

import { motion } from 'framer-motion';
import { Train, Clock, Wrench, AlertTriangle } from 'lucide-react';
import { FleetSnapshot } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';

interface FleetStatsProps {
  fleetData: FleetSnapshot;
}

export function FleetStats({ fleetData }: FleetStatsProps) {
  const stats = [
    {
      icon: Train,
      label: 'Total Trains',
      value: fleetData.totalTrains,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20'
    },
    {
      icon: Train,
      label: 'Operational',
      value: fleetData.operational,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-950/20'
    },
    {
      icon: Wrench,
      label: 'Maintenance',
      value: fleetData.maintenance,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-950/20'
    },
    {
      icon: AlertTriangle,
      label: 'Conflicts',
      value: fleetData.conflicts,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-950/20'
    }
  ];

  return (
    <div className="grid grid-cols-4 gap-3 mb-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="compact-stat-card">
                <div className="flex items-center space-x-2">
                  <div className={`p-1.5 rounded ${stat.bgColor}`}>
                    <Icon className={`h-3 w-3 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="stat-label">
                      {stat.label}
                    </p>
                    <p className="stat-value">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}