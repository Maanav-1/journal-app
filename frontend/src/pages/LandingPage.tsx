import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Sparkles, Shield, Brain, ArrowRight, Github } from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-100 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-black text-white p-1.5 rounded-lg shadow-xl">
              <Sparkles size={18} />
            </div>
            <span className="font-black tracking-tighter uppercase italic text-xl">Reflect</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate("/auth")} className="font-bold text-xs uppercase tracking-widest">
              Login
            </Button>
            <Button onClick={() => navigate("/auth")} className="bg-black text-white rounded-full px-6 font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-zinc-100 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-6">
              The Future of Introspection
            </span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
              A SANCTUARY FOR <br />
              <span className="text-zinc-400">YOUR THOUGHTS.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-500 font-medium leading-relaxed mb-10">
              The world's first minimalist journal with integrated sentiment analysis. 
              Secure, private, and powered by AI to help you understand your mind.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                onClick={() => navigate("/auth")}
                className="w-full sm:w-auto bg-black text-white h-14 px-10 rounded-full text-lg font-bold hover:scale-105 transition-transform group"
              >
                Start Writing <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline"
                onClick={() => window.open('https://github.com/Maanav-1/JournalApp-SpringBoot', '_blank')}
                className="w-full sm:w-auto h-14 px-10 rounded-full text-lg font-bold border-2 border-zinc-100"
              >
                <Github className="mr-2" size={20} /> Star on GitHub
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              icon: <Brain className="text-emerald-500" />, 
              title: "AI Analysis", 
              desc: "Every entry is analyzed for sentiment, helping you track your emotional trends over time." 
            },
            { 
              icon: <Shield className="text-blue-500" />, 
              title: "Privacy First", 
              desc: "Zero-knowledge encryption and secure JWT authentication. Your thoughts remain your own." 
            },
            { 
              icon: <Sparkles className="text-rose-500" />, 
              title: "Minimalist", 
              desc: "Designed to remove friction. No distractions, just you and the white space." 
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-white rounded-[2.5rem] shadow-sm border border-zinc-100"
            >
              <div className="mb-4 bg-zinc-50 w-12 h-12 rounded-2xl flex items-center justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-black tracking-tight mb-2 uppercase">{feature.title}</h3>
              <p className="text-zinc-500 font-medium leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 grayscale opacity-50">
            <div className="bg-black text-white p-1 rounded-md"><Sparkles size={14} /></div>
            <span className="font-black tracking-tighter uppercase italic text-sm">Reflect</span>
          </div>
          <p className="text-zinc-400 text-xs font-bold uppercase tracking-[0.2em]">
            © 2026 REFLECT CORP. BUILT FOR THE BOLD.
          </p>
        </div>
      </footer>
    </div>
  );
}