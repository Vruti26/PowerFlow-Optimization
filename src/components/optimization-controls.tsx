import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import { Zap, RotateCcw } from 'lucide-react';

interface OptimizationControlsProps {
  onOptimize: () => void;
  onReset: () => void;
  hasOptimized: boolean;
}

const OptimizationControls: FC<OptimizationControlsProps> = ({ onOptimize, onReset, hasOptimized }) => {
  return (
    <div className="flex items-center gap-4">
      <Button onClick={onOptimize} disabled={hasOptimized}>
        <Zap className="mr-2 h-4 w-4" />
        Optimize Network
      </Button>
      {hasOptimized && (
         <Button onClick={onReset} variant="outline">
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
      )}
    </div>
  );
};

export default OptimizationControls;
