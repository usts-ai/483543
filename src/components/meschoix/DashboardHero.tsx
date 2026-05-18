import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HERO_IMAGE, SIDE_IMAGE, MOCK_COMPLETENESS } from '../../data/mockDashboard';

export default function DashboardHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);

  return (
    <section ref={ref} className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/40 shadow-xl shadow-[#1e3a5f]/10">
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <img
          src={HERO_IMAGE}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/88 via-[#1e3a5f]/55 to-[#5b8a72]/75" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative grid gap-8 px-5 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6 text-white">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em]"
          >
            Plateforme d’anticipation
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl"
          >
            Vos volontés, unifiées et prêtes à être transmises avec sérénité.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.55 }}
            className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base"
          >
            Visualisez la complétude de votre dossier, anticipez les étapes de transmission et gardez vos documents sensibles dans un coffre chiffré, accessible uniquement selon vos règles.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.5 }}
            className="flex flex-wrap gap-3"
          >
            <span className="rounded-2xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold sm:text-sm">
              Coffre chiffré
            </span>
            <span className="rounded-2xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold sm:text-sm">
              Référents de confiance
            </span>
            <span className="rounded-2xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold sm:text-sm">
              Déclenchement à 3 niveaux
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.25, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-[#40E0D0]/40 via-transparent to-[#FFD700]/25 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/40 bg-white/10 p-5 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="h-14 w-14 overflow-hidden rounded-2xl border border-white/40">
                <img src={SIDE_IMAGE} alt="" className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-white/70">Complétude globale</p>
                <p className="text-2xl font-semibold text-white">{MOCK_COMPLETENESS}%</p>
              </div>
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#40E0D0] via-[#98d4a8] to-[#FFD700]"
                initial={{ width: 0 }}
                animate={{ width: `${MOCK_COMPLETENESS}%` }}
                transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <p className="mt-3 text-xs text-white/75">
              Prochaine étape suggérée : compléter le module Référents avec un accès conditionnel validé.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
