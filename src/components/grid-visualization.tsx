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

interface GridVisualizationProps {
  grid: number[][];
  stationNames: string[];
  optimizedEdges: Edge[];
}

const GridVisualization: FC<GridVisualizationProps> = ({ grid, stationNames, optimizedEdges }) => {
  const isOptimized = (rowIndex: number, colIndex: number) => {
    return optimizedEdges.some(
      edge =>
        (edge.u === rowIndex && edge.v === colIndex) ||
        (edge.u === colIndex && edge.v === rowIndex)
    );
  };

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="w-1/4 font-bold text-accent-foreground/80">Station</TableHead>
            {stationNames.map(name => (
              <TableHead key={name} className="text-center font-bold text-accent-foreground/80">
                {name}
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
                    isOptimized(rowIndex, colIndex) && 'bg-primary/20 text-primary-foreground font-bold'
                  )}
                >
                  {cost === Infinity ? '—' : cost}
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
