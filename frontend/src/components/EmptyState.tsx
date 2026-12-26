import { motion } from "framer-motion";

export function EmptyState({ message }: { message: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-full py-24 flex flex-col items-center justify-center bg-white border border-zinc-100 rounded-[3rem] shadow-sm overflow-hidden relative"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-50/50 to-transparent pointer-events-none" />

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative mb-8"
      >
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-zinc-200">
          <path d="M20 40L60 20L100 40V80L60 100L20 80V40Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 40L60 60L100 40" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M60 100V60" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            d="M40 50L60 60L80 50"
            stroke="black"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      <h3 className="text-xl font-bold text-zinc-900 relative z-10">Quiet in here, isn't it?</h3>
      <p className="text-zinc-400 mt-2 max-w-[280px] text-center text-sm font-medium relative z-10">
        {message}
      </p>
    </motion.div>
  );
}