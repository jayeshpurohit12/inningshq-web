export const PRIVACY_TOC = [
  { id: 'overview', label: 'Overview' },
  { id: 'data-collected', label: 'Data We Collect' },
  { id: 'permissions', label: 'Device Permissions' },
  { id: 'how-we-use', label: 'How We Use Data' },
  { id: 'sharing', label: 'Sharing & Processors' },
  { id: 'youtube', label: 'YouTube Live & APIs' },
  { id: 'security', label: 'Security & Storage' },
  { id: 'retention', label: 'Data Retention' },
  { id: 'account-deletion', label: 'Account Deletion', danger: true },
  { id: 'rights', label: 'Your Privacy Rights' },
  { id: 'children', label: "Children's Privacy" },
  { id: 'changes', label: 'Policy Updates' },
  { id: 'contact', label: 'Contact Us' },
] as const;

export const COLLECTED_DATA_ROWS = [
  {
    category: 'Account & Phone Number',
    examples: 'Mobile phone number (e.g., +91…) and one-time verification code (OTP).',
    purpose: 'Passwordless login, session security, and linking your player profile to teams you belong to.',
    required: 'Yes (to sign in)',
  },
  {
    category: 'Profile Information',
    examples: 'Display name and optional profile photo.',
    purpose: 'Identifying you across your account, teams, and scorecards.',
    required: 'Optional',
  },
  {
    category: 'Tournament & Roster Data',
    examples:
      'Tournament name, venue name (text), team names/crests, player names, phone numbers entered by organizers, gender category, team role (Captain / Vice-captain / Player), fixtures, ball-by-ball events, and match stats.',
    purpose:
      'Running tournaments, generating points tables, leaderboards, awards, career stats, and live scoreboards.',
    required: 'Creator features',
  },
  {
    category: 'Live Stream Credentials',
    examples: 'YouTube RTMPS stream key (if provided manually) and public YouTube watch URL.',
    purpose: 'Broadcasting live video to YouTube and letting viewers watch inside the app.',
    required: 'Go Live only',
  },
  {
    category: 'Camera & Audio Stream',
    examples: 'Live video and microphone audio while broadcasting on the Go Live screen.',
    purpose:
      'Streamed directly from your device over encrypted RTMPS (TLS) to YouTube Live. Not recorded or stored on INNINGS HQ servers.',
    required: 'Go Live only',
  },
  {
    category: 'Technical & Security Logs',
    examples:
      'Short-lived IP address for rate limiting, hashed authentication tokens, and redacted status/error diagnostics.',
    purpose: 'Preventing abuse, keeping WebSocket scoring synced, and protecting accounts.',
    required: 'Automatic',
  },
  {
    category: 'On-Device Diagnostics (Go Live)',
    examples: 'Battery level, charging state, and thermal state.',
    purpose:
      'Read strictly on-device to show HUD indicators and reduce bitrate/heat during long broadcasts. Never uploaded to analytics or ad servers.',
    required: 'Go Live only',
  },
] as const;

export const DELETION_TABLE_ROWS = [
  {
    dataType: 'Active login sessions & OTP codes',
    action: 'Immediately revoked and permanently deleted.',
    timeframe: 'Immediate',
  },
  {
    dataType: 'Account record (phone number, display name, roles)',
    action: 'Anonymized and unlinked from your account (phone replaced with an internal deleted placeholder).',
    timeframe: 'Immediate in-app (up to 30 days by email)',
  },
  {
    dataType: 'Profile photo (avatar)',
    action: 'Permanently deleted from object storage.',
    timeframe: 'Within 24 hours (up to 30 days max)',
  },
  {
    dataType: 'Local device data (tokens, preferences, saved stream key)',
    action: 'Cleared immediately from your device upon in-app deletion.',
    timeframe: 'Immediate',
  },
  {
    dataType: 'Live/draft tournaments owned solely by you',
    action: 'Moved out of public view and unlinked from your deleted account.',
    timeframe: 'Immediate in-app',
  },
  {
    dataType: 'Finished historical match scorecards',
    action:
      'Historical outcomes and scores created for other participants may remain anonymized (with your phone number removed) to preserve tournament integrity.',
    timeframe: 'Anonymized upon deletion',
  },
  {
    dataType: 'Backups & security records',
    action:
      'Encrypted backups (if any) roll off automatically; minimal logs needed for legal compliance or abuse prevention may remain briefly.',
    timeframe: 'Up to 30 days (unless required by law)',
  },
] as const;
