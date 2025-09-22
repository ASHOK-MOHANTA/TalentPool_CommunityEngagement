// src/pages/Settings.jsx
import useTheme from "../hooks/useTheme";

export default function Settings() {
  const [theme, setTheme] = useTheme();

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-900 dark:text-white shadow rounded-xl mt-10 transition-colors">
      <h2 className="text-2xl font-bold mb-6">Settings</h2>

      {/* Theme Preference */}
      <div>
        <h3 className="font-semibold mb-2">Theme</h3>
        <select
          className="border rounded p-2 dark:bg-gray-800 dark:border-gray-600"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>
    </div>
  );
}
