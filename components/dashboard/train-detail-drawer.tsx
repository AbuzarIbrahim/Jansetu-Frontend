'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, MapPin, Wrench, AlertTriangle } from 'lucide-react';
import { Train } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface TrainDetailDrawerProps {
  train: Train | null;
  onClose: () => void;
}

export function TrainDetailDrawer({ train, onClose }: TrainDetailDrawerProps) {
  if (!train) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed right-0 top-14 bottom-0 w-96 bg-background border-l border-border z-20 overflow-y-auto"
      >
        <div className="p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">{train.name}</h2>
              <p className="text-sm text-muted-foreground">{train.id}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Status Overview */}
          <Card className="mb-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Status Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Current Status</span>
                <Badge 
                  variant={train.status === 'conflict' ? 'destructive' : 'default'}
                  className="text-xs"
                >
                  {train.status.charAt(0).toUpperCase() + train.status.slice(1)}
                </Badge>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">AI Score</span>
                  <span className="text-sm font-medium">{train.aiScore}%</span>
                </div>
                <Progress value={train.aiScore} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Reliability</span>
                  <span className="text-sm font-medium">{train.reliability}%</span>
                </div>
                <Progress value={train.reliability} className="h-2" />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Priority Level</span>
                <Badge variant="outline" className="text-xs">
                  {train.priority.toUpperCase()}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Location & Route */}
          <Card className="mb-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center">
                <MapPin className="mr-2 h-4 w-4" />
                Location & Route
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Depot</span>
                <span className="text-sm">{train.depot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Current Location</span>
                <span className="text-sm">{train.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Route</span>
                <span className="text-sm">{train.route || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Capacity</span>
                <span className="text-sm">{train.capacity} passengers</span>
              </div>
            </CardContent>
          </Card>

          {/* Maintenance Info */}
          <Card className="mb-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center">
                <Wrench className="mr-2 h-4 w-4" />
                Maintenance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Last Maintenance</span>
                <span className="text-sm">
                  {new Date(train.lastMaintenance).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Next Inspection</span>
                <span className="text-sm">
                  {new Date(train.nextInspection).toLocaleDateString()}
                </span>
              </div>
              {train.overdueMaintenanceHours && (
                <div className="flex justify-between text-red-600">
                  <span className="text-sm">Overdue</span>
                  <span className="text-sm font-medium">
                    {train.overdueMaintenanceHours}h
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Conflicts */}
          {train.conflicts.length > 0 && (
            <Card className="mb-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center text-red-600">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Active Conflicts ({train.conflicts.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {train.conflicts.map((conflict, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 bg-red-50 dark:bg-red-950/20 rounded"
                    >
                      <span className="text-sm">{conflict}</span>
                      <Button variant="outline" size="sm" className="text-xs h-6">
                        Override
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* AI Explanation */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">AI Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {train.explanation}
              </p>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}