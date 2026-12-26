import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '@/api/axios';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { toast } from "sonner";
import { Loader2, Sparkles, Github } from 'lucide-react';

export default function AuthPage() {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 1. Get JWT from /public/login
      const loginRes = await api.post('/public/login', { userName, password });
      const token = loginRes.data;

      // 2. Handshake: Get Profile/Roles using the new token
      const userRes = await api.get('/user', {
        headers: { Authorization: `Bearer ${token}` }
      });

      const { roles } = userRes.data; 

      // 3. Persist to Zustand
      setAuth(token, userName, roles);
      
      toast.success("Welcome back!", { description: `Logged in as ${userName}` });
      navigate('/dashboard');
    } catch (error: any) {
      console.error("Auth Error:", error);
      const errorMsg = error.response?.status === 400 
        ? "Rate limit exceeded. Try again later." 
        : "Invalid credentials. Please try again.";
      toast.error("Authentication Failed", { description: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Signup with Username, Password, and Email
      await api.post('/public/signup', { userName, password, email });
      toast.success("Account created!", { description: "You can now login to your sanctuary." });
      // Reset form or switch to login tab
    } catch (error: any) {
      toast.error("Signup failed", { description: "Username might already be taken." });
    } finally {
      setLoading(false);
    }
  };

  const handleGitHubAuth = () => {
    // Redirects to Spring Security OAuth endpoint
    window.location.href = 'https://journalapp-springboot-8who.onrender.com/oauth2/authorization/github';
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA] p-6">
      <div className="w-full max-w-[400px]">
        <div className="flex flex-col items-center mb-8 space-y-2">
          <div className="bg-black text-white p-2 rounded-xl shadow-lg"><Sparkles size={24} /></div>
          <h1 className="text-3xl font-black tracking-tighter uppercase italic">Reflect</h1>
        </div>
        <Card className="border-none shadow-2xl bg-white rounded-[2rem] overflow-hidden">
          <CardHeader className="pt-8 pb-4 px-8">
            <CardTitle className="text-2xl font-bold tracking-tight">Access Sanctuary</CardTitle>
            <CardDescription className="text-zinc-500">Secure your digital thoughts.</CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-zinc-100 rounded-xl mb-8 p-1">
                <TabsTrigger value="login" className="rounded-lg font-bold text-xs uppercase tracking-wider">Login</TabsTrigger>
                <TabsTrigger value="signup" className="rounded-lg font-bold text-xs uppercase tracking-wider">Signup</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Username</Label>
                    <Input placeholder="user123" className="h-12 rounded-xl border-zinc-200" value={userName} onChange={(e) => setUserName(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Password</Label>
                    <Input type="password" placeholder="••••••••" className="h-12 rounded-xl border-zinc-200" value={password} onChange={(e) => setPassword(e.target.value)} required />
                  </div>
                  <Button className="w-full bg-black hover:bg-zinc-800 text-white h-12 rounded-xl font-bold mt-4" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Sign In"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Username</Label>
                    <Input placeholder="newuser" className="h-12 rounded-xl border-zinc-200" value={userName} onChange={(e) => setUserName(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Email</Label>
                    <Input type="email" placeholder="you@example.com" className="h-12 rounded-xl border-zinc-200" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Password</Label>
                    <Input type="password" placeholder="••••••••" className="h-12 rounded-xl border-zinc-200" value={password} onChange={(e) => setPassword(e.target.value)} required />
                  </div>
                  <Button className="w-full bg-black hover:bg-zinc-800 text-white h-12 rounded-xl font-bold mt-4" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Create Account"}
                  </Button>
                </form>
              </TabsContent>

              {/* Shared OAuth Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-zinc-100" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                  <span className="bg-white px-2 text-zinc-400">Or continue with</span>
                </div>
              </div>

              <Button 
                variant="outline" 
                type="button"
                className="w-full h-12 rounded-xl font-bold border-zinc-200 hover:bg-zinc-50 transition-colors" 
                onClick={handleGitHubAuth}
              >
                <Github className="mr-2" size={20} /> GitHub
              </Button>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}