import React from 'react';
import { motion } from 'framer-motion';

const social = [
  { label: 'LinkedIn', href: '#', path: 'M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.8-2.2 3.8-2.2 4 0 4.8 2.6 4.8 6v10h-4v-8.9c0-2.1 0-4.8-2.9-4.8-2.9 0-3.3 2.3-3.3 4.6V24h-4V8z' },
  { label: 'X', href: '#', path: 'M18.244 2H21l-7.6 8.7L22 22h-6.9l-5.4-6.9L5.1 22H2l8.1-9.3L2 2h7l4.9 6.3L18.244 2zm-2.5 18h1.7L8.4 4H6.5l9.244 16z' },
  { label: 'Facebook', href: '#', path: 'M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.2l-.4 3h-1.8v7A10 10 0 0 0 22 12' },
];

export default function DashboardFooter() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/60 bg-gradient-to-b from-[#eef6f1] to-[#e6f0ea]">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#ADD8E6]/40 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#98d4a8]/35 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, -25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="space-y-3">
          <p className="text-lg font-semibold text-[#1e3a5f]">meschoix.fr</p>
          <p className="text-sm leading-relaxed text-[#1e3a5f]/70">
            Anticipation funéraire, volontés centralisées et transmission sécurisée vers vos proches au moment voulu.
          </p>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#1e3a5f]/55">Liens utiles</p>
          <ul className="space-y-2 text-sm text-[#1e3a5f]/80">
            {['Centre d’aide', 'Sécurité des données', 'Tarifs et abonnements', 'Contact'].map((t) => (
              <li key={t}>
                <motion.a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-lg px-1 py-0.5"
                  whileHover={{ x: 6, color: '#1e3a5f' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                >
                  <span className="h-1 w-1 rounded-full bg-[#40E0D0]" />
                  {t}
                </motion.a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#1e3a5f]/55">Mentions</p>
          <ul className="space-y-2 text-sm text-[#1e3a5f]/80">
            {['Mentions légales', 'Politique de confidentialité', 'Conditions générales', 'Cookies'].map((t) => (
              <li key={t}>
                <motion.a
                  href="#"
                  className="block rounded-lg px-1 py-0.5 underline-offset-4 hover:underline"
                  whileHover={{ scale: 1.02 }}
                >
                  {t}
                </motion.a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#1e3a5f]/55">Réseaux</p>
          <div className="flex flex-wrap gap-3">
            {social.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/80 text-[#1e3a5f] shadow-sm"
                whileHover={{ y: -4, rotate: -3, boxShadow: '0 12px 30px rgba(30,58,95,0.18)' }}
                whileTap={{ scale: 0.96 }}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                  <path d={s.path} />
                </svg>
              </motion.a>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#1e3a5f]/55">Données hébergées en Union européenne.</p>
        </div>
      </div>
      <div className="border-t border-white/50 py-4 text-center text-xs text-[#1e3a5f]/55">
        © {new Date().getFullYear()} meschoix.fr — Démo visuelle sans données réelles.
      </div>
    </footer>
  );
}
