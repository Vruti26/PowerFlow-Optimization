import type { FC } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { Edge } from '@/lib/algorithms';
import { Input } from '@/components/ui/input';

interface GridVisualizationProps {
  grid: number[][];
  stationNames: string[];
  optimizedEdges: Edge[];
  onStationNameChange: (index: number, newName: string) => void;
  onCostChange: (rowIndex: number, colIndex: number, newCost: number) => void;
}

const GridVisualization: FC<GridVisualizationProps> = ({
  grid,
  stationNames,
  optimizedEdges,
  onStationNameChange,
  onCostChange,
}) => {
  const isOptimized = (rowIndex: number, colIndex: number) => {
    return optimizedEdges.some(
      (edge) =>
        (edge.u === rowIndex && edge.v === colIndex) ||
        (edge.u === colIndex && edge.v === rowIndex)
    );
  };

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="w-1/4 font-bold text-accent-foreground/80">
              Station
            </TableHead>
            {stationNames.map((name, index) => (
              <TableHead key={index} className="text-center font-bold text-accent-foreground/80">
                <Input
                  type="text"
                  value={name}
                  onChange={(e) => onStationNameChange(index, e.target.value)}
                  className="min-w-[100px] border-transparent bg-transparent text-center font-bold text-accent-foreground/80"
                />
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {grid.map((row, rowIndex) => (
            <TableRow key={rowIndex} className="hover:bg-card">
              <TableHead className="font-semibold">{stationNames[rowIndex]}</TableHead>
              {row.map((cost, colIndex) => (
                <TableCell
                  key={colIndex}
                  className={cn(
                    'text-center font-mono transition-colors duration-500',
                    rowIndex === colIndex ? 'text-muted-foreground' : 'text-foreground',
                    isOptimized(rowIndex, colIndex) &&
                      'bg-primary/20 text-primary-foreground font-bold'
                  )}
                >
                  {rowIndex === colIndex || rowIndex > colIndex ? (
                    cost === Infinity ? '—' : cost
                  ) : (
                    <Input
                      type="number"
                      value={cost === Infinity ? '' : cost}
                      onChange={(e) => {
                        const value = e.target.value === '' ? Infinity : Number(e.target.value);
                        onCostChange(rowIndex, colIndex, value);
                      }}
                      className={cn(
                        'min-w-[60px] border-transparent bg-transparent text-center font-mono',
                         isOptimized(rowIndex, colIndex) ? 'text-primary-foreground' : ''
                      )}
                      placeholder="∞"
                    />
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default GridVisualization;
