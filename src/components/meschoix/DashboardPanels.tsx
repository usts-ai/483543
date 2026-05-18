import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  DOCS_IMAGE,
  MOCK_ACTIVITY,
  MOCK_MODULES,
  MOCK_REFERENTS,
  MOCK_SUBSCRIPTION,
} from '../../data/mockDashboard';

export type DashboardTab = 'overview' | 'modules' | 'referents' | 'analytics';

const panelVariants = {
  initial: { opacity: 0, y: 18, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -12, filter: 'blur(4px)' },
};

type Props = {
  active: DashboardTab;
};

export default function DashboardPanels({ active }: Props) {
  const maxAct = useMemo(() => Math.max(...MOCK_ACTIVITY.map((d) => d.v)), []);
  const totalSub = useMemo(() => MOCK_SUBSCRIPTION.reduce((a, b) => a + b.value, 0), []);
  const [hoverBar, setHoverBar] = useState<string | null>(null);

  return (
    <div className="relative min-h-[420px] sm:min-h-[480px]">
      <AnimatePresence mode="wait">
        {active === 'overview' && (
          <motion.div
            key="overview"
            variants={panelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-6 lg:grid-cols-3"
          >
            <div className="lg:col-span-2 space-y-4 rounded-3xl border border-white/70 bg-white/80 p-5 shadow-lg backdrop-blur-md sm:p-7">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#1e3a5f]/55">Synthèse</p>
                  <h2 className="text-xl font-semibold text-[#1e3a5f] sm:text-2xl">Vue d’ensemble de votre espace</h2>
                </div>
                <span className="inline-flex w-fit rounded-full bg-[#98d4a8]/30 px-3 py-1 text-xs font-semibold text-[#1e3a5f]">
                  Dernière mise à jour : il y a 2 h
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { k: 'Documents indexés', v: '38', d: '+6 cette semaine' },
                  { k: 'Référents actifs', v: '3', d: 'Accès conditionnels' },
                  { k: 'Niveau de sécurité', v: 'Élevé', d: '2FA + chiffrement' },
                ].map((card, i) => (
                  <motion.div
                    key={card.k}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * i }}
                    whileHover={{ y: -4, boxShadow: '0 18px 40px rgba(30,58,95,0.12)' }}
                    className="rounded-2xl border border-[#ADD8E6]/60 bg-gradient-to-br from-white to-[#f3faf6] p-4"
                  >
                    <p className="text-xs text-[#1e3a5f]/60">{card.k}</p>
                    <p className="mt-1 text-2xl font-semibold text-[#1e3a5f]">{card.v}</p>
                    <p className="mt-1 text-xs text-[#1e3a5f]/55">{card.d}</p>
                  </motion.div>
                ))}
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/60">
                <div className="grid md:grid-cols-2">
                  <div className="relative h-48 md:h-auto md:min-h-[200px]">
                    <img src={DOCS_IMAGE} alt="" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/70 to-transparent md:bg-gradient-to-r" />
                    <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white md:text-base">
                      Coffre-fort : permissions granulaires et journalisation des accès.
                    </p>
                  </div>
                  <div className="space-y-3 bg-[#f8fafc] p-5">
                    <p className="text-sm font-semibold text-[#1e3a5f]">Transmission en 3 niveaux</p>
                    <div className="space-y-3">
                      {[
                        { t: 'Niveau 1', s: 'Information minimale aux référents désignés' },
                        { t: 'Niveau 2', s: 'Ouverture des volontés après événement validé' },
                        { t: 'Niveau 3', s: 'Remise complète des documents sensibles' },
                      ].map((step, idx) => (
                        <motion.div
                          key={step.t}
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15 + idx * 0.08 }}
                          className="flex gap-3 rounded-xl border border-white bg-white/90 p-3 shadow-sm"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#40E0D0] to-[#66BB6A] text-xs font-bold text-white">
                            {idx + 1}
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-[#1e3a5f]">{step.t}</p>
                            <p className="text-xs text-[#1e3a5f]/65">{step.s}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <motion.div
              layout
              className="rounded-3xl border border-white/70 bg-gradient-to-b from-[#E6E6FA]/80 to-white/90 p-5 shadow-lg backdrop-blur-md sm:p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1e3a5f]/55">Activité</p>
              <h3 className="mt-1 text-lg font-semibold text-[#1e3a5f]">Connexions sécurisées</h3>
              <div className="mt-6 flex h-44 items-end justify-between gap-2 pb-1">
                {MOCK_ACTIVITY.map((b) => (
                  <div key={b.label} className="relative flex flex-1 flex-col items-center justify-end gap-2">
                    <div className="relative flex h-36 w-full max-w-[2.25rem] items-end justify-center">
                      <AnimatePresence>
                        {hoverBar === b.label && (
                          <motion.span
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            className="pointer-events-none absolute bottom-full mb-2 whitespace-nowrap rounded-lg bg-[#1e3a5f] px-2 py-1 text-[10px] font-semibold text-white shadow-lg"
                          >
                            {b.v} sessions
                          </motion.span>
                        )}
                      </AnimatePresence>
                      <motion.div
                        className="w-full rounded-t-lg bg-gradient-to-t from-[#1e3a5f] to-[#40E0D0]"
                        initial={{ height: 0 }}
                        animate={{ height: `${(b.v / maxAct) * 100}%` }}
                        transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.05 }}
                        onHoverStart={() => setHoverBar(b.label)}
                        onHoverEnd={() => setHoverBar(null)}
                        whileHover={{ scaleY: 1.05, filter: 'brightness(1.08)' }}
                        style={{ minHeight: 8 }}
                      />
                    </div>
                    <span className="text-[10px] font-semibold text-[#1e3a5f]/55">{b.label}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#1e3a5f]/60">
                Visualisation indicative des sessions chiffrées sur six mois.
              </p>
            </motion.div>
          </motion.div>
        )}

        {active === 'modules' && (
          <motion.div
            key="modules"
            variants={panelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {MOCK_MODULES.map((m, i) => (
              <motion.article
                key={m.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -6, rotate: -0.3 }}
                className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/85 p-6 shadow-lg backdrop-blur-md"
              >
                <div
                  className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${m.tone} opacity-40 blur-2xl transition-opacity group-hover:opacity-70`}
                />
                <h3 className="relative text-lg font-semibold text-[#1e3a5f]">{m.title}</h3>
                <p className="relative mt-2 text-sm text-[#1e3a5f]/65">
                  Complétude du module et prochaines actions suggérées pour sécuriser vos données.
                </p>
                <div className="relative mt-5 h-2 overflow-hidden rounded-full bg-[#f1f5f9]">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${m.tone}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${m.pct}%` }}
                    transition={{ delay: 0.2 + i * 0.08, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <p className="relative mt-3 text-xs font-semibold text-[#1e3a5f]/55">{m.pct}% complété</p>
              </motion.article>
            ))}
          </motion.div>
        )}

        {active === 'referents' && (
          <motion.div
            key="referents"
            variants={panelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-4 lg:grid-cols-3"
          >
            {MOCK_REFERENTS.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="rounded-3xl border border-white/70 bg-white/90 p-5 shadow-lg backdrop-blur-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-base font-semibold text-[#1e3a5f]">{r.name}</p>
                  <span className="rounded-full bg-[#ADD8E6]/50 px-2 py-0.5 text-[10px] font-bold text-[#1e3a5f]">
                    N{r.niveau}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-[#1e3a5f]/50">{r.role}</p>
                <p className="mt-3 text-sm text-[#1e3a5f]/75">{r.access}</p>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-4 w-full rounded-2xl border border-[#98d4a8]/60 bg-gradient-to-r from-[#f5fbf7] to-white py-2 text-xs font-semibold text-[#1e3a5f]"
                >
                  Ajuster les permissions
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        )}

        {active === 'analytics' && (
          <motion.div
            key="analytics"
            variants={panelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-6 lg:grid-cols-2"
          >
            <div className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-lg backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1e3a5f]/55">Abonnements</p>
              <h3 className="mt-1 text-xl font-semibold text-[#1e3a5f]">Répartition indicative</h3>
              <div className="mt-6 space-y-4">
                {MOCK_SUBSCRIPTION.map((s) => (
                  <div key={s.label}>
                    <div className="mb-1 flex justify-between text-xs font-semibold text-[#1e3a5f]/70">
                      <span>{s.label}</span>
                      <span>{s.value}</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-[#f1f5f9]">
                      <motion.div
                        className={`h-full rounded-full ${s.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(s.value / totalSub) * 100}%` }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-[#1e3a5f]/55">
                Données de démonstration pour visualiser le reporting Stripe et les tendances d’usage.
              </p>
            </div>
            <div className="rounded-3xl border border-white/70 bg-gradient-to-br from-[#1e3a5f] to-[#5b8a72] p-6 text-white shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/70">Qualité de service</p>
              <h3 className="mt-1 text-xl font-semibold">Indicateurs dynamiques</h3>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { l: 'Temps de réponse moyen', v: '128 ms' },
                  { l: 'Taux de succès 2FA', v: '99,2 %' },
                  { l: 'Webhooks traités', v: '1,4k / jour' },
                  { l: 'Incidents signalés', v: '0 critique' },
                ].map((kpi, i) => (
                  <motion.div
                    key={kpi.l}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm"
                  >
                    <p className="text-[11px] text-white/75">{kpi.l}</p>
                    <p className="mt-2 text-lg font-semibold">{kpi.v}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
