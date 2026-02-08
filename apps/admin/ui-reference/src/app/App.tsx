import { RouterProvider } from 'react-router';
import { AuthProvider } from '@/app/context/AuthContext';
import { router } from '@/app/routes';
import { Toaster } from '@/app/components/ui/sonner';

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster />
    </AuthProvider>
  );
}
