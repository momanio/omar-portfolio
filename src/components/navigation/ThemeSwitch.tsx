import { FiCloud, FiMoon, FiSun } from "react-icons/fi";
import type { Theme } from "@/hooks/useTheme";

type ThemeSwitchProps = {
  theme: Theme | null;
  onToggle: () => void;
  showLabel?: boolean;
};

export function ThemeSwitch({ theme, onToggle, showLabel }: ThemeSwitchProps) {
  return (
    <button
      type="button"
      className="theme-switch"
      role="switch"
      aria-label={showLabel ? undefined : "Dark mode"}
      aria-checked={theme === "dark"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      disabled={theme === null}
      onClick={onToggle}
    >
      {showLabel && <span>Dark mode</span>}
      <span className="theme-sky" aria-hidden="true">
        <FiCloud className="theme-cloud" />
        <span className="theme-stars" />
        <span className="theme-disc"><FiSun className="theme-sun" /><FiMoon className="theme-moon" /></span>
      </span>
    </button>
  );
}
