import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '@/api/axios';
import { useAuthStore } from '@/store/useAuthStore';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function OAuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    const handleCallback = async () => {
      const token = searchParams.get('token'); //
      
      if (token) {
        try {
          // Handshake: Get Profile/Roles using the new token
          const userRes = await api.get('/user', {
            headers: { Authorization: `Bearer ${token}` }
          });

          const { userName, roles } = userRes.data;
          
          // Save to Zustand store
          setAuth(token, userName, roles);
          
          toast.success("GitHub Handshake Successful!");
          navigate('/dashboard');
        } catch (error) {
          console.error("Profile sync failed:", error);
          toast.error("Auth Failure", { description: "Could not sync your GitHub profile." });
          navigate('/auth'); // Redirect to auth on failure
        }
      } else {
        navigate('/auth'); // Redirect to auth if no token
      }
    };

    handleCallback();
  }, [searchParams, setAuth, navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
      <Loader2 className="animate-spin text-zinc-400" size={40} />
      <p className="text-zinc-500 font-medium tracking-tight">Syncing your sanctuary...</p>
    </div>
  );
}