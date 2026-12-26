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
import { Plus, Loader2 } from "lucide-react";

export function CreateEntry({ onEntryCreated }: { onEntryCreated: () => void }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Hits @PostMapping in JournalEntryController
      await api.post("/journal", { title, content });
      setTitle("");
      setContent("");
      setOpen(false);
      onEntryCreated(); // Refresh the list in Dashboard
    } catch (error) {
      alert("Failed to save entry. Check your backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-black text-white rounded-full px-6 py-6 shadow-xl hover:scale-105 transition-transform active:scale-95">
          <Plus className="mr-2" size={20} /> New Entry
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px] border-none shadow-2xl p-0 overflow-hidden">
        <form onSubmit={handleSubmit}>
          <div className="p-8 space-y-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold tracking-tight">Write Today's Entry</DialogTitle>
              <DialogDescription className="text-zinc-500">
                Capture your thoughts. They'll be analyzed for sentiment and stored securely.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-xs uppercase tracking-[0.15em] font-bold text-zinc-400">
                  Entry Title
                </Label>
                <Input
                  id="title"
                  placeholder="The morning sunrise..."
                  className="border-zinc-100 bg-zinc-50/50 focus:bg-white focus:ring-zinc-200 h-12"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content" className="text-xs uppercase tracking-[0.15em] font-bold text-zinc-400">
                  What happened?
                </Label>
                <Textarea
                  id="content"
                  placeholder="Start writing..."
                  className="min-h-[200px] border-zinc-100 bg-zinc-50/50 focus:bg-white focus:ring-zinc-200 resize-none leading-relaxed"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>
          <DialogFooter className="bg-zinc-50/80 p-6 border-t border-zinc-100">
            <Button type="submit" className="w-full bg-black text-white h-12 font-semibold" disabled={loading}>
              {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : "Publish Entry"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}