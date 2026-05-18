import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import type { DashboardTab } from './DashboardPanels';

const nav: { id: DashboardTab; label: string }[] = [
  { id: 'overview', label: 'Vue d’ensemble' },
  { id: 'modules', label: 'Modules' },
  { id: 'referents', label: 'Référents' },
  { id: 'analytics', label: 'Analytique' },
];

type Props = {
  active: DashboardTab;
  onSelect: (id: DashboardTab) => void;
};

export default function DashboardHeader({ active, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-white/40 bg-[#f5fbf7]/85 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.04, rotate: -1 }}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5b8a72] to-[#1e3a5f] text-sm font-semibold text-white shadow-lg shadow-[#1e3a5f]/25"
          >
            M
          </motion.div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1e3a5f]/70">Espace sécurisé</p>
            <p className="text-base font-semibold text-[#1e3a5f] sm:text-lg">meschoix.fr</p>
          </div>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
                className="relative rounded-full px-4 py-2 text-sm font-medium text-[#1e3a5f]/80 transition-colors hover:text-[#1e3a5f]"
              >
                {isActive && (
                  <motion.span
                    layoutId="navpill"
                    className="absolute inset-0 rounded-full bg-white shadow-md shadow-[#1e3a5f]/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute bottom-1 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#40E0D0] to-[#66BB6A]"
                  initial={{ opacity: 0, scaleX: 0.3 }}
                  animate={{
                    opacity: hovered === item.id && !isActive ? 1 : 0,
                    scaleX: hovered === item.id && !isActive ? 1 : 0.3,
                  }}
                  transition={{ duration: 0.25 }}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <motion.span
            className="hidden rounded-full border border-[#98d4a8]/60 bg-white/80 px-3 py-1 text-xs font-medium text-[#1e3a5f] sm:inline-block"
            animate={{ boxShadow: ['0 0 0 0 rgba(64,224,208,0.35)', '0 0 0 10px rgba(64,224,208,0)'] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            2FA activée
          </motion.span>
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/90 shadow-sm md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <span className="sr-only">Ouvrir le menu</span>
            <span className="flex flex-col gap-1.5">
              <motion.span
                className="block h-0.5 w-5 rounded-full bg-[#1e3a5f]"
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              />
              <motion.span
                className="block h-0.5 w-5 rounded-full bg-[#1e3a5f]"
                animate={open ? { opacity: 0 } : { opacity: 1 }}
              />
              <motion.span
                className="block h-0.5 w-5 rounded-full bg-[#1e3a5f]"
                animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/50 bg-[#f5fbf7]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {nav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelect(item.id);
                    setOpen(false);
                  }}
                  className={`rounded-xl px-4 py-3 text-left text-sm font-semibold ${
                    active === item.id
                      ? 'bg-white text-[#1e3a5f] shadow'
                      : 'text-[#1e3a5f]/75'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
