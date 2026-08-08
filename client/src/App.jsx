import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { store } from '@/store/store';
import { SocketProvider } from '@/context/SocketContext';
import AppRouter from '@/router/AppRouter';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Theme initializer component
const ThemeInit = ({ children }) => {
  const { mode } = useSelector((s) => s.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark');
  }, [mode]);

  return children;
};

const App = () => {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeInit>
          <SocketProvider>
            <AppRouter />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  borderRadius: '12px',
                  background: '#18181b',
                  color: '#f4f4f5',
                  fontSize: '14px',
                },
              }}
            />
          </SocketProvider>
        </ThemeInit>
      </QueryClientProvider>
    </Provider>
  );
};

export default App;
