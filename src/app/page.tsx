import Header from '@/components/layout/header';
import PowerFlowOptimizer from '@/components/power-flow-optimizer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <PowerFlowOptimizer />
      </main>
    </div>
  );
}
