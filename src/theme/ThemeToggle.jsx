import { useTheme } from './ThemeContext';
import { IconMoon, IconSun } from '../ui/icons';

/** Feature 22 — a single, keyboard-operable control for light / dark. */
export function ThemeToggle() {
  const { isDark, toggle } = useTheme();
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label={label}
      title={label}
    >
      {isDark ? <IconSun /> : <IconMoon />}
    </button>
  );
}
