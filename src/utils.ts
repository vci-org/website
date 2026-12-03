import type { Project } from './types';

// --- Button styles ---
const btnBase =
  'btn-motion inline-flex items-center justify-center gap-2 rounded-full font-semibold min-h-[48px] px-6 py-3 text-base';

export const btn = {
  primary: `${btnBase} bg-vci-amber text-vci-ink`,
  secondary: `${btnBase} bg-white text-vci-ink border border-vci-line2`,
  dark: `${btnBase} bg-vci-ink text-white`,
  ghostLight: `${btnBase} text-white border border-white/30 hover:bg-white/10`,
};

// --- Project helpers ---
export const getProjectYear = (project: Project) => project.id.match(/\d{4}/)?.[0] ?? '';
export const getProjectKind = (project: Project) => (project.id.startsWith('ecocamp') ? 'Ecocamp' : 'Cammino');
