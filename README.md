# Serverless Function Explorer

This is a Next.js application that demonstrates how to interact with serverless functions from a modern web UI. It features two examples: calculating dynamic ticket pricing and summing two numbers.

## What the App Does

- **Dynamic Ticket Pricing**: Calculates a ticket price based on base price, demand, and days until the event by calling a serverless function.
- **Sum Function**: Calculates the sum of two numbers using another serverless function.
- **Modern UI**: Built with Next.js, React, TypeScript, and styled with Tailwind CSS and shadcn/ui.
- **Best Practices**: Utilizes React functional components, hooks, server actions for API communication, and Zod for robust form validation.

## How to Run the App

1.  **Install Dependencies**:
    Open your terminal and run the following command to install all the necessary packages.

    ```bash
    npm install
    ```

2.  **Run the Development Server**:
    After the installation is complete, start the Next.js development server.

    ```bash
    npm run dev
    ```

    The application will be available at [http://localhost:9002](http://localhost:9002).

## How to Deploy to Vercel

Deploying this application to Vercel is straightforward.

1.  **Push to a Git Repository**:
    Ensure your project is a Git repository and you've pushed your code to a provider like GitHub, GitLab, or Bitbucket.

2.  **Import Project on Vercel**:
    - Go to your [Vercel dashboard](https://vercel.com/dashboard).
    - Click "Add New..." and select "Project".
    - Import your Git repository.

3.  **Configure and Deploy**:
    - Vercel will automatically detect that you're using Next.js and configure the build settings.
    - You don't need to set any environment variables for this demo.
    - Click "Deploy".

Vercel will build and deploy your application, providing you with a public URL once it's finished.
