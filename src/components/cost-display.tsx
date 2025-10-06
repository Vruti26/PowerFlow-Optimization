import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';

interface CostDisplayProps {
  totalCost: number;
}

const CostDisplay: FC<CostDisplayProps> = ({ totalCost }) => {
  return (
    <Card className="bg-muted/30 animate-in fade-in-50">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          Optimized Distribution Cost
        </CardTitle>
        <TrendingUp className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-primary">{totalCost.toLocaleString()}</div>
        <p className="text-xs text-muted-foreground">
          Total cost for minimum spanning tree network.
        </p>
      </CardContent>
    </Card>
  );
};

export default CostDisplay;
