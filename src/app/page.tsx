"use client";

import { useState } from "react";
import CreateTaskModal from "@/components/CreateTaskModal";
import { PlusCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSuccess = () => {
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden text-white font-sans selection:bg-indigo-500/30">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(50,50,90,0.15),transparent_50%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="z-10 w-full max-w-2xl px-8 py-12 border border-white/5 bg-white/5 backdrop-blur-xl rounded-[2rem] shadow-2xl relative"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[80px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="text-center space-y-6">
          <div className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-medium tracking-wide text-indigo-300 uppercase border rounded-full bg-indigo-500/10 border-indigo-500/20 mb-2">
            TaskFlow Dashboard
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Manage your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">tasks seamlessly</span>
          </h1>
          
          <p className="text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Welcome to the TaskFlow dashboard. Begin organizing your day effortlessly using our streamlined interface and real-time syncing.
          </p>

          <div className="pt-8">
            <button
              onClick={() => setIsModalOpen(true)}
              className="group relative inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-white transition-all bg-white/10 hover:bg-white/15 border border-white/10 rounded-2xl overflow-hidden hover:scale-[1.02] active:scale-[0.98]"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <PlusCircle className="w-5 h-5 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
              <span className="relative">Create New Task</span>
            </button>
          </div>

          <AnimatePresence>
            {successMsg && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6 text-sm font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 inline-block px-4 py-2 rounded-xl"
              >
                Task added successfully! (US1 Criteria completed)
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleSuccess}
      />
    </main>
  );
}

