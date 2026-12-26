import { useState } from "react";
import api from "@/api/axios";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Loader2 } from "lucide-react";

interface UpdateEntryProps {
  entry: { id: string; title: string; content: string };
  onEntryUpdated: () => void;
}

export function UpdateEntry({ entry, onEntryUpdated }: UpdateEntryProps) {
  const [title, setTitle] = useState(entry.title);
  const [content, setContent] = useState(entry.content);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Hits @PutMapping("/id/{myid}")
      // Uses JournalEntryDTO structure
      await api.put(`/journal/id/${entry.id}`, { title, content });
      setOpen(false);
      onEntryUpdated();
    } catch (error) {
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="text-zinc-300 hover:text-black rounded-full">
          <Pencil size={16} />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px] border-none shadow-2xl p-0">
        <form onSubmit={handleUpdate}>
          <div className="p-8 space-y-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Edit Reflection</DialogTitle>
              <DialogDescription>Modify your thoughts from this day.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold text-zinc-400">Title</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold text-zinc-400">Content</Label>
                <Textarea 
                  className="min-h-[200px] resize-none" 
                  value={content} 
                  onChange={(e) => setContent(e.target.value)} 
                  required 
                />
              </div>
            </div>
          </div>
          <DialogFooter className="bg-zinc-50 p-6 border-t">
            <Button type="submit" className="w-full bg-black text-white h-12" disabled={loading}>
              {loading ? <Loader2 className="animate-spin mr-2" /> : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}