import { stats } from '../data/content';
import { useCountUp } from '../hooks/useCountUp';
import { Reveal } from './ui/Reveal';
import { Sparkle } from './ui/Icons';

function Stat({ stat, index }: { stat: (typeof stats)[number]; index: number }) {
  const { ref, display } = useCountUp<HTMLDivElement>({ value: stat.value, decimals: stat.decimals });
  const full = `${stat.prefix}${stat.value.toLocaleString('en-US', {
    minimumFractionDigits: stat.decimals,
    maximumFractionDigits: stat.decimals,
  })}${stat.suffix}`;

  return (
    <Reveal className="stat" delay={index * 90} y={22}>
      <div className="stat-value" ref={ref} aria-label={full}>
        <span aria-hidden="true">
          {stat.prefix}
          {display}
          {stat.suffix}
        </span>
      </div>
      <div className="stat-label">
        <span className="stat-index">0{index + 1}</span>
        <span>{stat.label}</span>
      </div>
    </Reveal>
  );
}

export function StatsBand() {
  return (
    <section className="stats" aria-label="KINETIQ by the numbers">
      <div className="container">
        <Reveal className="stats-top">
          <span className="eyebrow dark">
            <span className="eyebrow-line" />
            THE SCOREBOARD
          </span>
          <span className="stats-note">Blended across active clients · last 24 months</span>
        </Reveal>

        <div className="stats-grid">
          {stats.map((stat, i) => (
            <Stat key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        <Reveal className="stats-bottom" delay={120}>
          <span className="stats-bottom-left">
            <Sparkle />
            Results, not excuses.
          </span>
          <span className="stats-bottom-right">Want the full breakdown? Ask for it on your call.</span>
        </Reveal>
      </div>
    </section>
  );
}
