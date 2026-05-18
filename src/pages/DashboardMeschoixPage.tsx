import React, { useState } from 'react';
import type { DashboardTab } from '../components/meschoix/DashboardPanels';
import { motion } from 'framer-motion';
import DashboardHeader from '../components/meschoix/DashboardHeader';
import DashboardFooter from '../components/meschoix/DashboardFooter';
import DashboardHero from '../components/meschoix/DashboardHero';
import DashboardPanels from '../components/meschoix/DashboardPanels';

export default function DashboardMeschoixPage() {
  const [tab, setTab] = useState<DashboardTab>('overview');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f5fbf7] via-[#eef6f1] to-[#e8f2ec] text-[#1e3a5f]">
      <DashboardHeader active={tab} onSelect={setTab} />
      <main className="mx-auto max-w-6xl space-y-10 px-4 pb-8 pt-6 sm:px-6 sm:pt-8">
        <DashboardHero />
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/60 bg-white/50 p-4 shadow-inner shadow-white/40 backdrop-blur-md sm:p-6"
        >
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1e3a5f]/50">Navigation fluide</p>
              <h2 className="text-lg font-semibold text-[#1e3a5f] sm:text-xl">Espace personnel sécurisé</h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#1e3a5f]/60 sm:text-sm">
              Sélectionnez une section : les panneaux se réorganisent avec des transitions douces pour mettre en avant vos priorités.
            </p>
          </div>
          <DashboardPanels active={tab} />
        </motion.section>
      </main>
      <DashboardFooter />
    </div>
  );
}
