import { Zap } from 'lucide-react';
import type { FC } from 'react';

const Header: FC = () => {
  return (
    <header className="border-b border-border/50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2 text-primary">
            <Zap className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            PowerFlow Optimizer
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
