/**
 * TAILWIND PRESET - THE ENGINEER'S MONOLITH
 * Import this preset into tailwind.config.js to inherit the complete design system tokens.
 * Example:
 *   module.exports = {
 *     presets: [require('./tailwind.preset.js')],
 *     ...
 *   }
 */

module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: {
          DEFAULT: 'var(--bg-surface)',
          elevated: 'var(--bg-surface-elevated)',
          overlay: 'var(--bg-surface-overlay)',
          subtle: 'var(--bg-surface-subtle)',
        },
        border: {
          subtle: 'var(--border-subtle)',
          muted: 'var(--border-muted)',
          strong: 'var(--border-strong)',
          accent: 'var(--border-accent)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
          inverse: 'var(--text-inverse)',
        },
        lime: {
          accent: 'var(--accent-lime)',
          hover: 'var(--accent-lime-hover)',
          active: 'var(--accent-lime-active)',
          subtle: 'var(--accent-lime-subtle)',
          dim: 'var(--accent-lime-dim)',
          glow: 'var(--accent-lime-glow)',
        },
        status: {
          active: 'var(--status-active)',
          wip: 'var(--status-wip)',
          lab: 'var(--status-lab)',
          error: 'var(--status-error)',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'Fira Code', 'monospace'],
      },
      maxWidth: {
        container: 'var(--container-max-width)',
        prose: 'var(--container-prose-width)',
      },
      borderRadius: {
        xs: 'var(--radius-xs)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        elevated: 'var(--shadow-elevated)',
        'lime-sm': 'var(--glow-lime-sm)',
        'lime-md': 'var(--glow-lime-md)',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
};
