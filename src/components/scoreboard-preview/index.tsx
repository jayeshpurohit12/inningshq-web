import { useState } from 'react';
import { SAMPLE_MATCH, SAMPLE_STANDINGS } from '../../data/content';
import './scoreboard-preview.css';

type PreviewTab = 'live' | 'table';

export function ScoreboardPreview() {
  const [tab, setTab] = useState<PreviewTab>('live');

  return (
    <div className="scoreboard" aria-label="Interactive match scoreboard preview">
      <div className="scoreboard__chrome">
        <div className="scoreboard__meta">
          <span className="scoreboard__live-dot" aria-hidden="true" />
          <span className="scoreboard__tournament">{SAMPLE_MATCH.tournament}</span>
        </div>

        <div className="scoreboard__tabs" role="tablist" aria-label="Scoreboard view">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'live'}
            className={`scoreboard__tab${tab === 'live' ? ' is-active' : ''}`}
            onClick={() => setTab('live')}
          >
            Live
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'table'}
            className={`scoreboard__tab${tab === 'table' ? ' is-active' : ''}`}
            onClick={() => setTab('table')}
          >
            Table
          </button>
        </div>
      </div>

      {tab === 'live' ? (
        <div className="scoreboard__body" role="tabpanel">
          <p className="scoreboard__stage">
            {SAMPLE_MATCH.stage} · {SAMPLE_MATCH.venue}
          </p>

          <div className="scoreboard__team">
            <div className="scoreboard__team-info">
              <span className="scoreboard__badge">{SAMPLE_MATCH.teamA.code}</span>
              <div>
                <div className="scoreboard__team-name">{SAMPLE_MATCH.teamA.name}</div>
                <div className="scoreboard__team-sub">{SAMPLE_MATCH.teamA.note}</div>
              </div>
            </div>
            <div className="scoreboard__score-col tabular">
              <span className="scoreboard__score">{SAMPLE_MATCH.teamA.score}</span>
              <span className="scoreboard__overs">{SAMPLE_MATCH.teamA.overs}</span>
            </div>
          </div>

          <div className="scoreboard__team is-batting">
            <div className="scoreboard__team-info">
              <span className="scoreboard__badge is-lime">{SAMPLE_MATCH.teamB.code}</span>
              <div>
                <div className="scoreboard__team-name">{SAMPLE_MATCH.teamB.name}</div>
                <div className="scoreboard__team-sub is-accent">{SAMPLE_MATCH.teamB.note}</div>
              </div>
            </div>
            <div className="scoreboard__score-col tabular">
              <span className="scoreboard__score is-large">{SAMPLE_MATCH.teamB.score}</span>
              <span className="scoreboard__overs">{SAMPLE_MATCH.teamB.overs}</span>
            </div>
          </div>

          <div className="scoreboard__strip">
            <div className="scoreboard__rates tabular">
              <span>
                CRR <strong>{SAMPLE_MATCH.crr}</strong>
              </span>
              <span>
                RRR <strong>{SAMPLE_MATCH.rrr}</strong>
              </span>
            </div>
            <div className="scoreboard__balls" aria-label="Recent deliveries">
              {SAMPLE_MATCH.recentBalls.map((ball, idx) => (
                <span key={`${ball.label}-${idx}`} className={`ball is-${ball.tone}`}>
                  {ball.label}
                </span>
              ))}
            </div>
          </div>

          <div className="scoreboard__players tabular">
            <div>
              <span className="scoreboard__label">Batters</span>
              <p>
                {SAMPLE_MATCH.striker.name} <strong>{SAMPLE_MATCH.striker.stats}</strong>
              </p>
              <p className="scoreboard__muted">
                {SAMPLE_MATCH.nonStriker.name} {SAMPLE_MATCH.nonStriker.stats}
              </p>
            </div>
            <div className="scoreboard__bowler">
              <span className="scoreboard__label">Bowler</span>
              <p>{SAMPLE_MATCH.bowler.name}</p>
              <p className="scoreboard__muted">{SAMPLE_MATCH.bowler.stats}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="scoreboard__body" role="tabpanel">
          <p className="scoreboard__stage">Group A Standings · Top 2 qualify</p>
          <div className="standings-wrap">
            <table className="standings-table tabular">
              <thead>
                <tr>
                  <th>Team</th>
                  <th>M</th>
                  <th>W</th>
                  <th>Pts</th>
                  <th>NRR</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_STANDINGS.map((row) => (
                  <tr key={row.team} className={row.qualified ? 'is-qual' : undefined}>
                    <td className="standings-team">
                      {row.qualified && <span className="qual-mark" aria-hidden="true">Q</span>}
                      {row.team}
                    </td>
                    <td>{row.played}</td>
                    <td>{row.won}</td>
                    <td className="standings-pts">{row.points}</td>
                    <td>{row.nrr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="scoreboard__footnote">
            Sample tournament view shown for preview. Live apps update every ball via WebSocket.
          </p>
        </div>
      )}
    </div>
  );
}
