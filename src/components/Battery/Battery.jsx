import './Battery.less';
import {
  FaBatteryFull,
  FaBolt,
  FaTimesCircle,
  FaVolumeMute,
  FaVolumeUp,
} from 'react-icons/fa';

function Battery({
  level,
  charging,
  isSupported,
  getBatteryColor,
  soundMuted,
  onToggleSound,
}) {
  return (
    <article className='card battery-card'>
      <h2 className='card-title'>
        <FaBatteryFull /> Battery Status
      </h2>
      <div className='card-content'>
        {isSupported ? (
          <figure className='battery-visual'>
            <div className='battery-icon'>
              <div
                className={`battery-body ${charging ? 'charging' : ''}`}
                role='meter'
                aria-label='Battery level'
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={level}
              >
                <div
                  className='battery-fill'
                  style={{
                    width: `${level}%`,
                    backgroundColor: getBatteryColor(),
                  }}
                />
                {charging && <FaBolt className='charging-bolt' />}
              </div>
              <div className='battery-tip' />
            </div>
            <figcaption className='battery-level'>{level}%</figcaption>
          </figure>
        ) : (
          <>
            <p>
              <FaTimesCircle /> Battery API not supported
            </p>
            <p className='help-text'>
              Battery status is not available in this browser.
            </p>
          </>
        )}
        <div className='battery-alert'>
          <span>Full battery alert</span>
          <button
            type='button'
            className={`sound-toggle ${soundMuted ? 'muted' : ''}`}
            aria-pressed={!soundMuted}
            aria-label={
              soundMuted
                ? 'Unmute full battery sound'
                : 'Mute full battery sound'
            }
            onClick={onToggleSound}
          >
            {soundMuted ? <FaVolumeMute /> : <FaVolumeUp />}
            {soundMuted ? 'Muted' : 'Sound on'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default Battery;
