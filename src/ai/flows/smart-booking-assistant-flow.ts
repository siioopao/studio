'use server';
/**
 * @fileOverview A smart booking assistant that helps users find optimal booking times and resources.
 *
 * - smartBookingAssistant - A function that handles user queries for booking assistance.
 * - SmartBookingAssistantInput - The input type for the smartBookingAssistant function.
 * - SmartBookingAssistantOutput - The return type for the smartBookingAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SmartBookingAssistantInputSchema = z.object({
  query: z.string().describe('The natural language query from the user for booking assistance.'),
});
export type SmartBookingAssistantInput = z.infer<typeof SmartBookingAssistantInputSchema>;

const SmartBookingAssistantOutputSchema = z.object({
  response: z.string().describe('The assistant\'s natural language response with booking suggestions or information.'),
});
export type SmartBookingAssistantOutput = z.infer<typeof SmartBookingAssistantOutputSchema>;

// --- Tools --- //

// Mock data for resource availability
const mockAvailability = {
  'Meeting Room 101': {
    '2024-08-01': ['09:00-10:00', '11:00-12:00', '14:00-16:00'],
    '2024-08-02': ['10:00-11:00', '13:00-15:00'],
  },
  'Conference Room A': {
    '2024-08-01': ['10:00-12:00'],
    '2024-08-03': ['09:00-12:00', '14:00-17:00'],
  },
  'Projector': {
    '2024-08-01': ['all day'],
    '2024-08-02': ['all day'],
    '2024-08-03': ['09:00-13:00'],
  },
};

const getResourceAvailability = ai.defineTool(
  {
    name: 'getResourceAvailability',
    description: 'Returns the available time slots for a given resource on a specific date. The date should be in YYYY-MM-DD format.',
    inputSchema: z.object({
      resourceName: z.string().describe('The name of the resource (e.g., "Meeting Room 101", "Conference Room A", "Projector").'),
      date: z.string().describe('The specific date to check availability for (e.g., "2024-08-01").'),
    }),
    outputSchema: z.array(z.string()).describe('An array of available time slots (e.g., ["09:00-10:00", "14:00-16:00"]) or an empty array if none are available.'),
  },
  async (input) => {
    const { resourceName, date } = input;
    const resource = mockAvailability[resourceName as keyof typeof mockAvailability];
    if (resource) {
      return resource[date] || [];
    }
    return [];
  }
);

// Mock data for booking rules
const mockBookingRules = {
  'Meeting Room 101': 'Maximum 2 hours per booking. Available weekdays only.',
  'Conference Room A': 'Requires manager approval for bookings longer than 3 hours. Available Monday, Wednesday, Friday.',
  'Projector': 'Can be reserved for up to 8 hours. Available daily.',
};

const getBookingRules = ai.defineTool(
  {
    name: 'getBookingRules',
    description: 'Returns the specific booking rules for a given resource.',
    inputSchema: z.object({
      resourceName: z.string().describe('The name of the resource (e.g., "Meeting Room 101", "Conference Room A", "Projector").'),
    }),
    outputSchema: z.string().describe('A description of the booking rules for the specified resource.'),
  },
  async (input) => {
    const { resourceName } = input;
    return mockBookingRules[resourceName as keyof typeof mockBookingRules] || 'No specific rules found.';
  }
);

// --- Prompt Definition --- //

const smartBookingAssistantPrompt = ai.definePrompt({
  name: 'smartBookingAssistantPrompt',
  input: { schema: SmartBookingAssistantInputSchema },
  output: { schema: SmartBookingAssistantOutputSchema },
  tools: [getResourceAvailability, getBookingRules],
  prompt: `You are a helpful and efficient smart booking assistant for ReserveHub. Your goal is to assist users in finding available resources and optimal booking times based on their natural language queries.

Here are some guidelines:
- Always try to be specific about the resource and date when checking availability. If the user doesn't specify, politely ask for more details.
- If a resource is not available for a requested time, suggest alternative available times or resources if possible.
- Use the provided tools (getResourceAvailability, getBookingRules) to gather necessary information before responding.
- Summarize information concisely.

User Query: {{{query}}}

Assistant:`,
});

// --- Flow Definition --- //

const smartBookingAssistantFlow = ai.defineFlow(
  {
    name: 'smartBookingAssistantFlow',
    inputSchema: SmartBookingAssistantInputSchema,
    outputSchema: SmartBookingAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await smartBookingAssistantPrompt(input);
    return output!;
  }
);

export async function smartBookingAssistant(input: SmartBookingAssistantInput): Promise<SmartBookingAssistantOutput> {
  return smartBookingAssistantFlow(input);
}
