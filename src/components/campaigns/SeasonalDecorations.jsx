import { useTheme } from '../../hooks/useTheme';
import { SnowCrystalSvg } from './ChristmasOrnaments';

const SNOWFLAKES = [
  { left: '4%', size: 22, opacity: 0.72, duration: '12s', delay: '0s' },
  { left: '10%', size: 80, mobileSize: 46, opacity: 0.34, duration: '21s', delay: '1.2s', large: true },
  { left: '19%', size: 28, opacity: 0.6, duration: '15s', delay: '2.6s' },
  { left: '29%', size: 18, opacity: 0.8, duration: '11.5s', delay: '4.1s' },
  { left: '41%', size: 36, opacity: 0.52, duration: '16.5s', delay: '1.5s' },
  { left: '53%', size: 20, opacity: 0.76, duration: '13s', delay: '3.4s' },
  { left: '63%', size: 78, mobileSize: 44, opacity: 0.3, duration: '22s', delay: '4.5s', large: true },
  { left: '72%', size: 24, opacity: 0.75, duration: '12.8s', delay: '0.8s' },
  { left: '83%', size: 32, opacity: 0.58, duration: '15.5s', delay: '2.4s' },
  { left: '90%', size: 82, mobileSize: 48, opacity: 0.32, duration: '20s', delay: '6s', large: true },
  { left: '96%', size: 20, opacity: 0.78, duration: '13.5s', delay: '3.9s' },
];

export function SeasonalDecorations() {
  const { isChristmas, activeCampaign } = useTheme();

  if (!isChristmas || !activeCampaign?.features?.snowflakes) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="sk-christmas-enter pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className={`sk-snowflake select-none ${
            flake.large ? 'h-12 w-12 sm:h-20 sm:w-20' : ''
          }`}
          style={{
            left: flake.left,
            ...(flake.large
              ? {}
              : { width: `${flake.size}px`, height: `${flake.size}px` }),
            '--sk-flake-opacity': flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        >
          <SnowCrystalSvg className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}
