import { useState, useEffect, useRef, useCallback } from 'react';
import { STORAGE_KEYS } from '../constants';

export const useBattery = () => {
  const [batteryStatus, setBatteryStatus] = useState({
    level: null,
    charging: null,
    isSupported: false,
  });
  const [soundMuted, setSoundMuted] = useState(() => {
    try {
      return (
        window.localStorage.getItem(STORAGE_KEYS.BATTERY_ALERT_MUTED) === 'true'
      );
    } catch (error) {
      console.error('Could not read battery alert preference:', error);
      return false;
    }
  });

  const previousLevelRef = useRef(null);

  const playSound = useCallback(() => {
    // eslint-disable-next-line no-undef
    const audio = new Audio('/battery-full.wav');
    audio.play().catch(error => {
      console.error('Could not play battery alert sound:', error);
    });
  }, []);

  useEffect(() => {
    const { level, charging } = batteryStatus;
    const previousLevel = previousLevelRef.current;

    if (
      charging &&
      level === 100 &&
      previousLevel !== null &&
      previousLevel < 100 &&
      !soundMuted
    ) {
      playSound();
    }

    previousLevelRef.current = charging ? level : null;
  }, [batteryStatus, playSound, soundMuted]);

  useEffect(() => {
    let battery = null;
    let handleBatteryChange = null;
    let isDisposed = false;

    const updateBatteryStatus = batteryManager => {
      setBatteryStatus({
        level: Math.round(batteryManager.level * 100),
        charging: batteryManager.charging,
        isSupported: true,
      });
    };

    const setupBattery = async () => {
      if ('getBattery' in navigator) {
        try {
          battery = await navigator.getBattery();
          if (isDisposed) return;

          updateBatteryStatus(battery);

          handleBatteryChange = () => updateBatteryStatus(battery);
          battery.addEventListener('levelchange', handleBatteryChange);
          battery.addEventListener('chargingchange', handleBatteryChange);
        } catch (err) {
          if (!isDisposed) {
            console.error('Battery API error:', err);
            setBatteryStatus(prev => ({ ...prev, isSupported: false }));
          }
        }
      } else {
        setBatteryStatus(prev => ({ ...prev, isSupported: false }));
      }
    };

    setupBattery();

    return () => {
      isDisposed = true;
      if (battery && handleBatteryChange) {
        battery.removeEventListener('levelchange', handleBatteryChange);
        battery.removeEventListener('chargingchange', handleBatteryChange);
      }
    };
  }, []);

  const toggleSound = useCallback(() => {
    const nextMuted = !soundMuted;
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.BATTERY_ALERT_MUTED,
        String(nextMuted)
      );
    } catch (error) {
      console.error('Could not save battery alert preference:', error);
    }
    setSoundMuted(nextMuted);
  }, [soundMuted]);

  const getBatteryColor = () => {
    const { level, charging } = batteryStatus;
    if (charging || level >= 50) return '#2da44e';
    if (level === null) return '#8c959f';
    if (level >= 20) return '#fbbf24';
    return '#cf222e';
  };

  return {
    ...batteryStatus,
    getBatteryColor,
    soundMuted,
    toggleSound,
  };
};
