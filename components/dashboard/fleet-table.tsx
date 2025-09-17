'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Wrench,
  Info,
  MoreHorizontal,
  Eye,
  Settings
} from 'lucide-react';
import { Train } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useUpdateTrainStatus } from '@/hooks/use-fleet';

interface FleetTableProps {
  trains: Train[];
  onTrainSelect: (train: Train) => void;
}

export function FleetTable({ trains, onTrainSelect }: FleetTableProps) {
  const updateTrainStatus = useUpdateTrainStatus();

  const getStatusIcon = (status: Train['status']) => {
    switch (status) {
      case 'operational':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'maintenance':
        return <Wrench className="h-4 w-4 text-yellow-600" />;
      case 'standby':
        return <Clock className="h-4 w-4 text-blue-600" />;
      case 'conflict':
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: Train['status']) => {
    const variants = {
      operational: 'default',
      maintenance: 'secondary',
      standby: 'outline',
      conflict: 'destructive'
    } as const;

    return (
      <Badge variant={variants[status]} className="compact-badge">
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getPriorityColor = (priority: Train['priority']) => {
    switch (priority) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="rounded border">
      <Table className="compact-table">
        <TableHeader>
          <TableRow className="border-b">
            <TableHead className="w-[120px]">Train ID</TableHead>
            <TableHead className="w-[180px]">Location</TableHead>
            <TableHead className="w-[90px]">Status</TableHead>
            <TableHead className="w-[100px]">AI Score</TableHead>
            <TableHead className="w-[80px]">Priority</TableHead>
            <TableHead className="w-[80px]">Conflicts</TableHead>
            <TableHead className="w-[40px]">Info</TableHead>
            <TableHead className="w-[40px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {trains.map((train, index) => (
            <TableRow
              key={train.id}
              className="cursor-pointer"
              onClick={() => onTrainSelect(train)}
            >
              <TableCell>
                <div>
                  <div className="font-medium">{train.id}</div>
                  <div className="text-muted-foreground truncate">
                    {train.name}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{train.depot}</div>
                  <div className="text-muted-foreground">
                    {train.location}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center space-x-1">
                  {getStatusIcon(train.status)}
                  {getStatusBadge(train.status)}
                </div>
              </TableCell>
              <TableCell>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{train.aiScore}%</span>
                    <span className="text-muted-foreground">
                      R: {train.reliability}%
                    </span>
                  </div>
                  <Progress value={train.aiScore} className="compact-progress" />
                </div>
              </TableCell>
              <TableCell>
                <span className={`font-medium ${getPriorityColor(train.priority)}`}>
                  {train.priority.toUpperCase()}
                </span>
              </TableCell>
              <TableCell>
                {train.conflicts.length > 0 ? (
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Badge variant="destructive" className="compact-badge">
                          {train.conflicts.length}
                        </Badge>
                      </TooltipTrigger>
                      <TooltipContent>
                        <div className="space-y-1">
                          {train.conflicts.map((conflict, idx) => (
                            <div key={idx} className="text-xs">{conflict}</div>
                          ))}
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                ) : (
                  <span className="text-muted-foreground">None</span>
                )}
              </TableCell>
              <TableCell>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-5 w-5">
                        <Info className="h-2.5 w-2.5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-60">
                      <p className="text-xs">{train.reason}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreHorizontal className="h-2.5 w-2.5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onTrainSelect(train)}>
                      <Eye className="mr-2 h-3 w-3" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-3 w-3" />
                      Override
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}