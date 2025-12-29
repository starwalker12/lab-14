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
import { calculateSum } from '@/app/actions';
import ResultDisplay from './result-display';
import ResultItem from './result-item';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const formSchema = z.object({
  num1: z.coerce.number(),
  num2: z.coerce.number(),
});

type FormValues = z.infer<typeof formSchema>;

interface ResultState {
  result: any | null;
  rawResponse: string | null;
  isLoading: boolean;
}

export default function SumFunctionCard() {
  const [state, setState] = useState<ResultState>({
    result: null,
    rawResponse: null,
    isLoading: false,
  });
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      num1: 5,
      num2: 5,
    },
  });

  async function onSubmit(values: FormValues) {
    setState({ ...state, isLoading: true, result: null, rawResponse: null });
    const response = await calculateSum(values);

    if (response.error && !response.data?.error) {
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
        <CardTitle as="h2" className="font-headline text-2xl">Sum Function</CardTitle>
        <CardDescription>
          Adds two numbers together using a simple function.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="num1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number 1</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 10" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="num2"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number 2</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 20" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full" disabled={state.isLoading}>
              {state.isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Calculate Sum
            </Button>
          </form>
        </Form>

        {(state.result || state.rawResponse) && (
           <div className="mt-6 space-y-6">
            <Separator />
            {state.result && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Result</h3>
                {state.result.sum !== undefined && (
                   <div className="rounded-lg border p-4">
                     <ResultItem label="Sum" value={state.result.sum} className="text-xl font-bold text-primary" />
                   </div>
                )}
                 {state.result.error && (
                    <Alert variant="destructive">
                        <AlertTitle>API Validation Error</AlertTitle>
                        <AlertDescription>{state.result.error}</AlertDescription>
                    </Alert>
                )}
              </div>
            )}
            {state.rawResponse && <ResultDisplay data={state.rawResponse} />}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
