# **App Name**: Serverless Function Explorer

## Core Features:

- Dynamic Ticket Pricing Calculation: Takes base price, demand, and days until event as inputs and calculates the dynamic ticket price using a serverless function, displaying the final price, multipliers, and raw JSON response.
- Sum Calculation: Takes two numbers as inputs and calculates their sum using a serverless function. Displays the result or any error messages, along with the raw JSON response.
- API Request Handler: Reusable helper function to handle POST requests to the provided API endpoints, manage loading states, and process responses or errors.
- Input Validation: Validates user inputs for both functions before sending the requests to prevent errors and ensure data integrity.
- Loading State Management: Display a loading indicator while waiting for API responses to provide user feedback during the calculation process.
- Error Handling: Display user-friendly error messages in case of API failures or invalid inputs to ensure a smooth user experience.

## Style Guidelines:

- Primary color: Deep purple (#673AB7) for a modern, sophisticated feel.
- Background color: Light gray (#F5F5F5) for a clean, neutral backdrop.
- Accent color: Blue-violet (#7949ce) to add a sophisticated and eye-catching feel for CTAs and highlights.
- Body and headline font: 'Inter', a grotesque-style sans-serif, for a modern, neutral, objective look.
- Centered layout with responsive design. Two cards stacked on mobile, side-by-side on desktop.
- Clearly separate inputs, buttons, results, and error sections within each card with clean spacing.
- Subtle loading spinner animation while waiting for API responses.