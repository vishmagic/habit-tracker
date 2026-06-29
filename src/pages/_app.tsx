import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HabitProvider } from '@/contexts/HabitContext';

// Create a client
const queryClient = new QueryClient();

export default function App({ Component, pageProps }: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <HabitProvider>
        <Component {...pageProps} />
      </HabitProvider>
    </QueryClientProvider>
  );
}