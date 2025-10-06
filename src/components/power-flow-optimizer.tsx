'use client';

import { useState } from 'react';
import { initialGrid, stationNames } from '@/lib/grid-data';
import { kruskalMST, type Edge } from '@/lib/algorithms';
import GridVisualization from './grid-visualization';
import OptimizationControls from './optimization-controls';
import CostDisplay from './cost-display';
import DynamicRouting from './dynamic-routing';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

export default function PowerFlowOptimizer() {
  const [optimizedEdges, setOptimizedEdges] = useState<Edge[]>([]);
  const [totalCost, setTotalCost] = useState<number | null>(null);

  const handleOptimize = () => {
    const { mst, totalCost } = kruskalMST(initialGrid);
    setOptimizedEdges(mst);
    setTotalCost(totalCost);
  };

  const handleReset = () => {
    setOptimizedEdges([]);
    setTotalCost(null);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Power Grid Network</CardTitle>
            <CardDescription>
              A cost matrix representing the power grid. Lower values are better. Click 'Optimize Network' to find the cheapest way to connect all stations.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <GridVisualization
              grid={initialGrid}
              stationNames={stationNames}
              optimizedEdges={optimizedEdges}
            />
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <OptimizationControls onOptimize={handleOptimize} onReset={handleReset} hasOptimized={totalCost !== null} />
              {totalCost !== null && <CostDisplay totalCost={totalCost} />}
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <DynamicRouting />
      </div>
    </div>
  );
}
