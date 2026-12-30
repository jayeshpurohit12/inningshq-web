export interface ScoreboardStandingRow {
  team: string;
  played: number;
  won: number;
  lost: number;
  points: number;
  nrr: string;
  qualified?: boolean;
}

export const SAMPLE_MATCH = {
  tournament: 'Ratlam Premier Cup 2026',
  stage: 'Semi-Final 1 · 12 Overs',
  venue: 'Nehru Stadium, Ratlam',
  teamA: {
    code: 'MS',
    name: 'Malwa Strikers',
    score: '124/5',
    overs: '12.0 ov',
    note: 'First innings complete',
  },
  teamB: {
    code: 'RX',
    name: 'Ratlam XI',
    score: '98/4',
    overs: '9.2 ov',
    note: 'Need 27 runs from 16 balls',
  },
  crr: '10.50',
  rrr: '10.13',
  recentBalls: [
    { label: '4', tone: 'boundary' },
    { label: '1', tone: 'run' },
    { label: 'W', tone: 'wicket' },
    { label: '6', tone: 'six' },
    { label: '0', tone: 'dot' },
    { label: '2', tone: 'run' },
  ] as const,
  striker: { name: 'R. Patidar*', stats: '38 (19)' },
  nonStriker: { name: 'V. Joshi', stats: '14 (9)' },
  bowler: { name: 'A. Sharma', stats: '2-24 (2.2)' },
};

export const SAMPLE_STANDINGS: ScoreboardStandingRow[] = [
  { team: 'Malwa Strikers', played: 4, won: 3, lost: 1, points: 6, nrr: '+1.428', qualified: true },
  { team: 'Ratlam XI', played: 4, won: 3, lost: 1, points: 6, nrr: '+0.892', qualified: true },
  { team: 'Sailana Royals', played: 4, won: 2, lost: 2, points: 4, nrr: '-0.115' },
  { team: 'Jaora Challengers', played: 4, won: 0, lost: 4, points: 0, nrr: '-2.104' },
];

export const CORE_FEATURES = [
  {
    id: 'scoring',
    eyebrow: '01 · Live Scoring',
    title: 'Ball-by-ball scoring built for match-day speed',
    description:
      'Record runs, wides, no-balls, byes, leg byes, penalties, retirements, wickets, and Super Overs in seconds — even when scorers switch fast between overs.',
    points: [
      'Automatic strike rotation, over progression, and free-hit tracking',
      'Instant undo and strict match-state validation to prevent scorecard mistakes',
      'WebSocket sync pushes every delivery to viewers and stream overlays in real time',
    ],
  },
  {
    id: 'tournaments',
    eyebrow: '02 · Tournaments & Points Table',
    title: 'From first fixture to final trophy without spreadsheets',
    description:
      'Organizers can set up leagues or knockouts, manage rosters with phone verification, keep drafts private until ready, and let standings calculate automatically.',
    points: [
      'Accurate Net Run Rate (NRR) with full-quota all-out rules and Super Over isolation',
      'Owner-only edit controls keep every tournament safe from accidental edits',
      'Automatic MVP leaderboards, batting/bowling tables, and career stats',
    ],
  },
  {
    id: 'broadcast',
    eyebrow: '03 · YouTube Live Broadcast',
    title: 'Go live straight from your phone with crisp overlays',
    description:
      'Broadcast matches directly over encrypted RTMPS to your YouTube channel while viewers follow the live video and scorecard side by side inside the app.',
    points: [
      'Clean read-only web overlay URL built for OBS and live stream production',
      'Device-local stream key storage backed by OS Keystore / Keychain',
      'On-device battery and thermal indicators protect long match broadcasts',
    ],
  },
] as const;

export interface AppShowcaseSlide {
  id: string;
  step: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  bullets: string[];
}

export const SHOWCASE_SLIDES: AppShowcaseSlide[] = [
  {
    id: 'live-scoring',
    step: '01',
    tag: 'Live Scoring',
    title: 'Score every ball in one clean tap',
    description:
      'High-contrast scoring buttons built for bright sunlight — record runs, wides, no-balls, wickets, free hits, Super Overs, and instant undo without losing the over.',
    image: '/assets/screens/01-live-scoring.webp',
    alt: 'INNINGS HQ live scoring screen showing ball-by-ball controls and recent overs',
    bullets: ['Instant WebSocket sync', 'Automatic strike rotation', 'Full-quota & Super Over rules'],
  },
  {
    id: 'youtube-live',
    step: '02',
    tag: 'Go Live',
    title: 'Broadcast to YouTube with TV scoreboards',
    description:
      'Stream directly from your phone over encrypted RTMPS with clean live scoreboard graphics, adaptive bitrate, thermal monitoring, and zero watermarks.',
    image: '/assets/screens/02-youtube-live.webp',
    alt: 'INNINGS HQ Go Live YouTube RTMPS streaming screen with transparent TV scoreboard overlay',
    bullets: ['720p / 1080p hardware H.264', 'Zero watermarks', 'Battery-saving dim lock'],
  },
  {
    id: 'watch-live',
    step: '03',
    tag: 'Watch Live',
    title: 'Video and live scorecard side by side',
    description:
      'Families, teammates, and supporters follow the YouTube livestream and ball-by-ball commentary together inside one clean viewer experience.',
    image: '/assets/screens/03-watch-live.webp',
    alt: 'INNINGS HQ viewer screen combining live YouTube video and real-time cricket scorecard',
    bullets: ['No login barrier for viewers', 'Live partnership & fall of wickets', 'Instant shareable links'],
  },
  {
    id: 'tournaments',
    step: '04',
    tag: 'Tournaments',
    title: 'Organize leagues & knockouts effortlessly',
    description:
      'Build custom cups with team crests, captain roles, flexible overs, and owner-only permissions. Draft tournaments stay private until your fixtures are ready.',
    image: '/assets/screens/04-tournaments.webp',
    alt: 'INNINGS HQ tournament hub displaying fixtures, teams, and organizers controls',
    bullets: ['Draft & publish control', 'Strict owner-only edits', 'Custom overs & ball types'],
  },
  {
    id: 'points-table',
    step: '05',
    tag: 'Points Table',
    title: 'Automatic standings & Net Run Rate',
    description:
      'No manual Excel sheets after every match. Standings, qualification markers, wins, losses, and exact Net Run Rate update the instant a match wraps up.',
    image: '/assets/screens/05-points-table.webp',
    alt: 'INNINGS HQ points table screen showing automatic standings and Net Run Rate',
    bullets: ['Accurate NRR calculations', 'Qualification indicators', 'Playoff bracket ready'],
  },
  {
    id: 'player-stats',
    step: '06',
    tag: 'Stats & Awards',
    title: 'Career stats, MVP & tournament leaderboards',
    description:
      'Celebrate local talent with automatically tracked batting, bowling, fielding, milestones, Orange/Purple style leaders, and player career histories.',
    image: '/assets/screens/06-player-stats.webp',
    alt: 'INNINGS HQ player statistics screen with batting, bowling, and MVP leaderboard',
    bullets: ['Single-pass MVP scoring', 'Batting & bowling rankings', 'Personal career profiles'],
  },
];

export const TICKER_ITEMS = [
  'Ball-by-Ball Live Scoring',
  'Direct YouTube Live (RTMPS)',
  'Real-Time NRR & Standings',
  'T20 · T10 · Box Cricket',
  'Super Over Support',
  'Transparent Stream Overlays',
  'WhatsApp OTP Login (+91)',
  'Zero Ads · Zero Tracking',
] as const;

export const WORKFLOW_STEPS = [
  {
    step: '1',
    title: 'Sign in with WhatsApp OTP',
    detail: 'Quick passwordless login for Indian (+91) mobile numbers — viewers join immediately, organizers toggle Creator access on sign-in.',
  },
  {
    step: '2',
    title: 'Create your tournament',
    detail: 'Set overs, squad size, ball type, playoff format, and teams. Keep it in Draft until your schedule is ready to publish.',
  },
  {
    step: '3',
    title: 'Score & broadcast live',
    detail: 'Tap every delivery, stream directly to YouTube Live, and share one live link with players, families, and local supporters.',
  },
] as const;
