import './index.css';

import { context, requestExpandedMode } from '@devvit/web/client';
import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { getTodayDateString } from '../shared/generator';
import type { InitDataResponse, LeaderboardEntry } from '../shared/types';

export const Splash = () => {
  const [data, setData] = useState<InitDataResponse | null>(null);

  useEffect(() => {
    async function loadInit() {
      try {
        const res = await fetch('/api/init');
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        console.warn('Splash init fetch warning:', err);
      }
    }
    void loadInit();
  }, []);

  const todayStr = data?.dateStr || getTodayDateString();
  const username = data?.username || context.username || 'Operative';
  const streak = data?.profile?.currentStreak ?? 0;
  const topPlayers: LeaderboardEntry[] = data?.leaderboard?.slice(0, 3) || [];
  const directive = data?.directive;

  return (
    <div className="savior-splash">
      <header className="savior-splash-top">
        <span className="savior-edition">
          <span className="savior-spark">✦</span> A NEW MAZE EVERY DAY
        </span>
        <span className="savior-date">{todayStr}</span>
      </header>

      <div className="savior-splash-hero">
        <div className="savior-brand-mark" aria-hidden="true">
          ✦
        </div>
        <h1>
          Savior<span className="savior-title-dot">.</span>
        </h1>
        <p className="savior-tagline">A little courage goes a long way.</p>
        <p className="savior-description">
          Find a food chest. Dodge the Hunters. Make it to the glowing exit.
          Every player faces today&apos;s maze together.
        </p>
      </div>

      <div
        className="savior-route"
        aria-label="How to play: move through the maze, collect food, and reach the exit"
      >
        <span className="savior-route-stop">
          <span className="savior-route-icon savior-route-start">●</span>
          <span>YOU</span>
        </span>
        <span className="savior-route-line" aria-hidden="true" />
        <span className="savior-route-stop">
          <span className="savior-route-icon savior-route-food">✦</span>
          <span>FOOD</span>
        </span>
        <span className="savior-route-line" aria-hidden="true" />
        <span className="savior-route-stop">
          <span className="savior-route-icon savior-route-exit">◎</span>
          <span>EXIT</span>
        </span>
      </div>

      {directive && (
        <div className="savior-community-card">
          <div className="savior-community-heading">
            <span>♥ Today&apos;s team rescue</span>
            <strong>{directive.totalExtractions}/15 escaped</strong>
          </div>
          <div
            className="savior-progress"
            role="progressbar"
            aria-valuenow={directive.totalExtractions}
            aria-valuemin={0}
            aria-valuemax={15}
            aria-label="Team extractions"
          >
            <span
              style={{
                width: `${Math.min(100, (directive.totalExtractions / 15) * 100)}%`,
              }}
            />
          </div>
          <small>Play your part. Everyone&apos;s run helps the group.</small>
        </div>
      )}

      {topPlayers.length > 0 && (
        <div className="savior-leaders">
          <span>Today&apos;s trailblazers</span>
          <span>
            {topPlayers
              .map(
                (entry) =>
                  `#${entry.rank} ${entry.username} · ${entry.score.toLocaleString()}`
              )
              .join('   /   ')}
          </span>
        </div>
      )}

      <div className="savior-splash-bottom">
        <button
          className="savior-start"
          onClick={(e) => requestExpandedMode(e.nativeEvent, 'game')}
        >
          Play today&apos;s maze <span aria-hidden="true">↗</span>
        </button>
        <span>
          Playing as {username} · New maze at 00:00 UTC{' '}
          {streak > 0 ? `· ${streak} day streak` : ''}
        </span>
      </div>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);
