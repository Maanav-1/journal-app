import { useEffect, useState } from "react";
import api from "@/api/axios";
import { Card, CardContent } from "@/components/ui/card"; // Removed CardHeader, CardTitle
import { Button } from "@/components/ui/button";
import { User, Mail, ShieldAlert, ArrowLeft } from "lucide-react"; // Removed ShieldCheck
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface UserInfo {
  userName: string;
  email: string;
  roles: string[];
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<UserInfo[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUsers = async () => {
      try {
        // Hits @GetMapping("/all-users")
        const res = await api.get("/admin/all-users");
        setUsers(res.data);
      } catch (err) {
        console.error("Forbidden access");
      }
    };
    loadUsers();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/dashboard")} className="gap-2">
            <ArrowLeft size={16} /> Back to Dashboard
          </Button>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-500 text-white rounded-lg shadow-lg">
              <ShieldAlert size={20} />
            </div>
            <h1 className="text-2xl font-black tracking-tighter uppercase">Admin Console</h1>
          </div>
        </div>

        <div className="grid gap-4">
          {users.map((user, idx) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={user.userName}
            >
              <Card className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-400">
                      <User size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">@{user.userName}</h3>
                      <p className="text-sm text-zinc-500 flex items-center gap-1">
                        <Mail size={12} /> {user.email || "No email provided"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {user.roles.map(role => (
                      <span key={role} className={`px-2 py-1 rounded text-[10px] font-black tracking-widest uppercase border ${
                        role === 'ADMIN' ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-zinc-50 text-zinc-600 border-zinc-100'
                      }`}>
                        {role}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}