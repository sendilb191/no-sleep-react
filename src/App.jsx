import './App.less';
import { FaLock, FaMoon, FaSun } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import { useWakeLock } from './hooks/useWakeLock';
import { useBattery } from './hooks/useBattery';
import WakeLock from './components/WakeLock/WakeLock';
import Battery from './components/Battery/Battery';
import History from './components/History/History';

const THEME_STORAGE_KEY = 'no-sleep-theme';

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    setTheme(nextTheme);
  };

  const {
    isActive,
    isSupported,
    error,
    selectedTimer,
    formatTimeRemaining,
    startTimer,
    history,
    formatDuration,
    getCurrentSessionTime,
  } = useWakeLock();
  const {
    level,
    charging,
    isSupported: batterySupported,
    getBatteryColor,
    soundMuted,
    toggleSound,
  } = useBattery();

  return (
    <main className='app'>
      <header className='header'>
        <h1>
          <FaLock /> Keep your screen awake
        </h1>
        <button
          type='button'
          className='theme-toggle'
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          onClick={toggleTheme}
        >
          {theme === 'light' ? <FaMoon /> : <FaSun />}
          <span>{theme === 'light' ? 'Dark' : 'Light'} mode</span>
        </button>
      </header>

      <section className='cards-container'>
        <WakeLock
          isActive={isActive}
          isSupported={isSupported}
          error={error}
          selectedTimer={selectedTimer}
          formatTimeRemaining={formatTimeRemaining}
          startTimer={startTimer}
        />

        <Battery
          level={level}
          charging={charging}
          isSupported={batterySupported}
          getBatteryColor={getBatteryColor}
          soundMuted={soundMuted}
          onToggleSound={toggleSound}
        />

        <History
          history={history}
          formatDuration={formatDuration}
          getCurrentSessionTime={getCurrentSessionTime}
          isActive={isActive}
        />
      </section>
    </main>
  );
}

export default App;
