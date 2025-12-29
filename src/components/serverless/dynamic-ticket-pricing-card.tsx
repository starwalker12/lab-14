"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { calculateTicketPrice } from '@/app/actions';
import ResultDisplay from './result-display';
import ResultItem from './result-item';

const formSchema = z.object({
  basePrice: z.coerce.number().positive('Base price must be a positive number.'),
  demand: z.coerce.number().positive('Demand must be a positive number.'),
  daysUntilEvent: z.coerce.number().int().min(0, 'Days must be a non-negative integer.'),
});

type FormValues = z.infer<typeof formSchema>;

interface ResultState {
  result: any | null;
  rawResponse: string | null;
  isLoading: boolean;
}

export default function DynamicTicketPricingCard() {
  const [state, setState] = useState<ResultState>({
    result: null,
    rawResponse: null,
    isLoading: false,
  });
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      basePrice: 100,
      demand: 1,
      daysUntilEvent: 30,
    },
  });

  async function onSubmit(values: FormValues) {
    setState({ ...state, isLoading: true, result: null, rawResponse: null });

    const response = await calculateTicketPrice(values);

    if (response.error) {
      toast({
        variant: 'destructive',
        title: 'API Error',
        description: response.error,
      });
    }

    setState({
      isLoading: false,
      result: response.data,
      rawResponse: response.rawResponse,
    });
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle as="h2" className="font-headline text-2xl">Dynamic Ticket Pricing</CardTitle>
        <CardDescription>
          Calculates ticket price based on demand and time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="basePrice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Base Price</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder="e.g., 50.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="demand"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Demand Multiplier</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" placeholder="e.g., 1.5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="daysUntilEvent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Days Until Event</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 14" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full" disabled={state.isLoading}>
              {state.isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Calculate Ticket Price
            </Button>
          </form>
        </Form>

        {(state.result || state.rawResponse) && (
          <div className="mt-6 space-y-6">
            <Separator />
            {state.result && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Results</h3>
                <div className="space-y-2 rounded-lg border p-4">
                    <ResultItem label="Final Price" value={`$${state.result.finalPrice}`} className="text-xl font-bold text-primary" />
                    <ResultItem label="Price Increase" value={`${state.result.priceIncrease}`} />
                    <Separator className="my-2"/>
                    <ResultItem label="Base Price" value={`$${Number(state.result.basePrice).toFixed(2)}`} />
                    <ResultItem label="Demand" value={state.result.demand} />
                    <ResultItem label="Days Until Event" value={state.result.daysUntilEvent} />
                    <ResultItem label="Demand Multiplier" value={state.result.demandMultiplier} />
                    <ResultItem label="Time Multiplier" value={state.result.timeMultiplier} />
                </div>
              </div>
            )}
            {state.rawResponse && <ResultDisplay data={state.rawResponse} />}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
