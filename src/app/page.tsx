import DynamicTicketPricingCard from '@/components/serverless/dynamic-ticket-pricing-card';
import SumFunctionCard from '@/components/serverless/sum-function-card';

export default function Home() {
  return (
    <main className="min-h-screen w-full p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
            Serverless Function Explorer
          </h1>
          <p className="text-muted-foreground mt-2 md:text-lg">
            Interact with live serverless functions directly from your browser.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <DynamicTicketPricingCard />
          <SumFunctionCard />
        </div>
      </div>
    </main>
  );
}
