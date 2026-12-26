import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '@/api/axios';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, LogOut, TrendingUp, Smile, Frown, Meh, LayoutGrid, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { CreateEntry } from '@/components/CreateEntry'; 
import { UpdateEntry } from '@/components/UpdateEntry'; 

interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  sentiment?: string;
}

export default function Dashboard() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [, setLoading] = useState(true);
  const { username, roles, logout } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const response = await api.get('/journal'); //
      setEntries(response.data);
    } catch (error) {
      toast.error("Failed to load journals");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/journal/id/${id}`);
      toast.success("Entry deleted");
      fetchEntries();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  const filteredEntries = useMemo(() => {
    if (!entries) return [];
    return entries.filter(entry => {
      const title = entry.title?.toLowerCase() || "";
      const content = entry.content?.toLowerCase() || "";
      const query = searchQuery.toLowerCase();
      return title.includes(query) || content.includes(query);
    });
  }, [entries, searchQuery]);

  const sentimentStats = useMemo(() => {
    const stats = { POSITIVE: 0, NEGATIVE: 0, NEUTRAL: 0 };
    entries.forEach(e => {
      const s = e.sentiment?.toUpperCase();
      if (s === 'POSITIVE') stats.POSITIVE++;
      else if (s === 'NEGATIVE') stats.NEGATIVE++;
      else if (s === 'NEUTRAL') stats.NEUTRAL++;
    });
    return stats;
  }, [entries]);

  return (
    <div className="min-h-screen bg-[#F6F6F7] p-4 md:p-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-12">
        <div className="flex items-center space-x-3">
          <div className="bg-black text-white p-2 rounded-lg"><LayoutGrid size={20}/></div>
          <h1 className="text-2xl font-black tracking-tighter uppercase italic">Reflect</h1>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm font-bold text-zinc-500 uppercase tracking-widest">@{username}</span>
          {roles.includes('ADMIN') && (
             <Button variant="outline" className="border-2 border-black font-bold uppercase text-[10px]" onClick={() => navigate('/admin')}>Admin</Button>
          )}
          {/* Logout redirects to Landing page (/) */}
          <Button variant="ghost" size="icon" onClick={() => { logout(); navigate('/'); }}><LogOut size={20}/></Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <Card className="rounded-[2rem] border-none shadow-xl bg-white overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 flex items-center">
                <TrendingUp size={14} className="mr-2"/> Mood Board
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <div className="bg-emerald-50 text-emerald-600 p-3 rounded-2xl mb-2 flex justify-center"><Smile size={24}/></div>
                <div className="text-2xl font-black">{sentimentStats.POSITIVE}</div>
                <div className="text-[8px] font-bold text-zinc-400 uppercase">Positive</div>
              </div>
              <div className="text-center">
                <div className="bg-rose-50 text-rose-600 p-3 rounded-2xl mb-2 flex justify-center"><Frown size={24}/></div>
                <div className="text-2xl font-black">{sentimentStats.NEGATIVE}</div>
                <div className="text-[8px] font-bold text-zinc-400 uppercase">Negative</div>
              </div>
              <div className="text-center">
                <div className="bg-amber-50 text-amber-600 p-3 rounded-2xl mb-2 flex justify-center"><Meh size={24}/></div>
                <div className="text-2xl font-black">{sentimentStats.NEUTRAL}</div>
                <div className="text-[8px] font-bold text-zinc-400 uppercase">Neutral</div>
              </div>
            </CardContent>
          </Card>
          
          <CreateEntry onEntryCreated={fetchEntries} />
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18}/>
            <Input className="h-14 pl-12 rounded-[1.5rem] border-none shadow-md bg-white text-lg focus-visible:ring-black" placeholder="Search your soul..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence>
              {filteredEntries.map((entry) => (
                <motion.div 
                  key={entry.id} 
                  layout 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <Card className="rounded-[2rem] border-none shadow-md hover:shadow-xl transition-all bg-white h-full group">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold text-zinc-400">{new Date(entry.date).toLocaleDateString()}</span>
                        <div className="flex items-center gap-1">
                          {entry.sentiment && (
                            <div className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                              entry.sentiment === 'POSITIVE' ? 'bg-emerald-100 text-emerald-700' : 
                              entry.sentiment === 'NEGATIVE' ? 'bg-rose-100 text-rose-700' : 'bg-zinc-100 text-zinc-700'
                            }`}>
                              {entry.sentiment}
                            </div>
                          )}
                          <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                            <UpdateEntry 
                              entry={{ id: entry.id, title: entry.title, content: entry.content }} 
                              onEntryUpdated={fetchEntries} 
                            />
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="text-zinc-300 hover:text-rose-500 rounded-full"
                              onClick={() => handleDelete(entry.id)}
                            >
                              <Trash2 size={16} />
                            </Button>
                          </div>
                        </div>
                      </div>
                      <CardTitle className="text-xl font-bold tracking-tight">{entry.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-zinc-500 line-clamp-3 text-sm leading-relaxed">{entry.content}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}