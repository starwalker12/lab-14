"use server";

// API URLs are defined here
const DYNAMIC_PRICING_URL = 'https://faas-blr1-8177d592.doserverless.co/api/v1/web/fn-651751fc-5571-4eab-858d-7419973e9297/default/dynamic-ticket-pricing';
const SUM_FUNCTION_URL = 'https://faas-blr1-8177d592.doserverless.co/api/v1/web/fn-651751fc-5571-4eab-858d-7419973e9297/default/sum-function';

interface TicketPricingPayload {
  basePrice: number;
  demand: number;
  daysUntilEvent: number;
}

interface SumPayload {
  num1: number;
  num2: number;
}

type ActionResult<T> = {
  data: T | null;
  error: string | null;
  rawResponse: string;
};

// Reusable helper function for making POST requests
async function postJson(url: string, payload: object) {
  console.log('Request URL:', url);
  console.log('Request Payload:', payload);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const responseText = await response.text();
  console.log('Raw Response:', responseText);

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return JSON.parse(responseText);
}

// Request logic for dynamic ticket pricing
export async function calculateTicketPrice(payload: TicketPricingPayload): Promise<ActionResult<any>> {
  try {
    const data = await postJson(DYNAMIC_PRICING_URL, payload);
    return { data, error: null, rawResponse: JSON.stringify(data, null, 2) };
  } catch (e) {
    // Error handling is implemented here
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    console.error('Error in calculateTicketPrice:', error);
    return { data: null, error, rawResponse: JSON.stringify({ error }, null, 2) };
  }
}

// Request logic for sum function
export async function calculateSum(payload: SumPayload): Promise<ActionResult<any>> {
  try {
    const data = await postJson(SUM_FUNCTION_URL, payload);
    if (data.error) {
        return { data, error: data.error, rawResponse: JSON.stringify(data, null, 2) };
    }
    return { data, error: null, rawResponse: JSON.stringify(data, null, 2) };
  } catch (e) {
    // Error handling is implemented here
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    console.error('Error in calculateSum:', error);
    return { data: null, error, rawResponse: JSON.stringify({ error }, null, 2) };
  }
}
