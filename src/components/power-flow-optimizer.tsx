'use client';

import { useState, useCallback } from 'react';
import { initialGrid, stationNames as initialStationNames } from '@/lib/grid-data';
import { kruskalMST, type Edge } from '@/lib/algorithms';
import GridVisualization from './grid-visualization';
import OptimizationControls from './optimization-controls';
import CostDisplay from './cost-display';
import DynamicRouting from './dynamic-routing';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

export default function PowerFlowOptimizer() {
  const [stationNames, setStationNames] = useState(initialStationNames);
  const [grid, setGrid] = useState(initialGrid);
  const [optimizedEdges, setOptimizedEdges] = useState<Edge[]>([]);
  const [totalCost, setTotalCost] = useState<number | null>(null);

  const resetOptimization = useCallback(() => {
    if (optimizedEdges.length > 0 || totalCost !== null) {
      setOptimizedEdges([]);
      setTotalCost(null);
    }
  }, [optimizedEdges, totalCost]);

  const handleOptimize = () => {
    const { mst, totalCost } = kruskalMST(grid);
    setOptimizedEdges(mst);
    setTotalCost(totalCost);
  };

  const handleReset = () => {
    setGrid(initialGrid);
    setStationNames(initialStationNames);
    resetOptimization();
  };
  
  const handleStationNameChange = (index: number, newName: string) => {
    const newStationNames = [...stationNames];
    newStationNames[index] = newName;
    setStationNames(newStationNames);
    resetOptimization();
  };

  const handleCostChange = (rowIndex: number, colIndex: number, newCost: number) => {
    const newGrid = grid.map(row => [...row]);
    const costValue = isNaN(newCost) || newCost < 0 ? Infinity : newCost;
    newGrid[rowIndex][colIndex] = costValue;
    newGrid[colIndex][rowIndex] = costValue; // Keep it symmetric
    setGrid(newGrid);
    resetOptimization();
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
              grid={grid}
              stationNames={stationNames}
              optimizedEdges={optimizedEdges}
              onStationNameChange={handleStationNameChange}
              onCostChange={handleCostChange}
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
