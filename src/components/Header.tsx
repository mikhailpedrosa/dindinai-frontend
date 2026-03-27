'use client';

import React from 'react';
import { Wallet, Bell, Search, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-border/50">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-9 h-9 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            Dindiai
          </span>
        </motion.div>

        {/* Navigation / Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 mr-8">
            <NavLink label="Planos" />
            <NavLink label="Comunidade" />
            <NavLink label="Sobre" />
          </div>

          <div className="flex items-center gap-2">
            <IconButton icon={<Search className="w-5 h-5" />} />
            <IconButton icon={<Bell className="w-5 h-5" />} />
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-border flex items-center justify-center cursor-pointer hover:border-emerald-500/50 transition-colors">
              <User className="w-4 h-4 text-slate-300" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({ label }: { label: string }) {
  return (
    <a href="#" className="text-sm font-medium text-slate-400 hover:text-emerald-400 transition-colors">
      {label}
    </a>
  );
}

function IconButton({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/5 rounded-lg transition-all">
      {icon}
    </button>
  );
}
