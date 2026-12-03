// Challenges tab content (src/pages/challenges.tsx): goals, shown like the
// in-game challenge list. DRAFTED FROM THE PORTFOLIO — edit freely.
//
// A goal is complete when `progress >= target`. Use target 1 for yes/no goals.
// `progress: 'codex'` counts published Codex entries automatically.

export type ChallengeTier = 'active' | 'mastery' | 'completed';

/** Icon names map to lucide-react icons in src/pages/challenges.tsx. */
export type ChallengeIcon = 'motor' | 'drone' | 'bike' | 'book' | 'board' | 'grad' | 'git' | 'trophy' | 'plane' | 'briefcase';

export interface Challenge {
  title: string;
  description: string;
  tier: ChallengeTier;
  /** Picture shown in the card's art box. */
  icon: ChallengeIcon;
  progress: number | 'codex';
  target: number;
  /** What finishing it unlocks — flavour text in the reward slot. */
  reward: string;
  /** Optional date the goal was completed, e.g. 'Aug 2025'. */
  completed?: string;
}

export const challengeTiers: { id: ChallengeTier; name: string; blurb: string }[] = [
  { id: 'active', name: 'Active', blurb: 'What I am working toward right now.' },
  { id: 'mastery', name: 'Mastery', blurb: 'Long-term goals that take years, not weeks.' },
  { id: 'completed', name: 'Completed', blurb: 'Challenges already cleared.' },
];

export const challenges: Challenge[] = [
  // ── Active ───────────────────────────────────────────────
  {
    title: 'Spin it sensorless',
    icon: 'motor',
    description: 'Run a brushless motor closed-loop with sensorless FOC on my own ESC board, in Rust.',
    tier: 'active',
    progress: 2,
    target: 4,
    reward: 'Unlocks: four ESCs for the drone',
  },
  {
    title: 'Fly what I built',
    icon: 'drone',
    description: 'Take the from-scratch racing drone (frame, ESC, firmware) through its first stable flight.',
    tier: 'active',
    progress: 0,
    target: 1,
    reward: 'Unlocks: Drone From Scratch → Operational',
  },
  {
    title: 'Dashboard on the road',
    icon: 'bike',
    description: "Ship the Thunderbikes dashboard firmware on the bike for a full competition season.",
    tier: 'active',
    progress: 1,
    target: 2,
    reward: 'Unlocks: 12% CPU dashboard in the wild',
  },
  {
    title: 'Open the Codex',
    icon: 'book',
    description: 'Publish ten Codex entries: build logs, debugging stories, and notes worth sharing.',
    tier: 'active',
    progress: 'codex',
    target: 10,
    reward: 'Unlocks: a searchable archive of what I learned',
  },

  // ── Mastery ──────────────────────────────────────────────
  {
    title: 'Full-stack hardware',
    icon: 'board',
    description: 'Design, fabricate, and write the firmware for a board that ends up in a shipped product.',
    tier: 'mastery',
    progress: 0,
    target: 1,
    reward: 'Mastery: board-to-product',
  },
  {
    title: 'Graduate Engineering Physics',
    icon: 'grad',
    description: 'Finish the UBC Engineering Physics degree, Class of 2029. Progress is in years.',
    tier: 'mastery',
    progress: 3.5,
    target: 6,
    reward: 'Mastery: BASc, Engineering Physics',
  },
  {
    title: 'Upstream contribution',
    icon: 'git',
    description: 'Land a merged change in an open-source flight stack or embedded Rust crate.',
    tier: 'mastery',
    progress: 0,
    target: 1,
    reward: 'Mastery: name in the commit log',
  },

  // ── Completed ────────────────────────────────────────────
  {
    title: 'Win robot summer',
    icon: 'trophy',
    description: 'Take first place in the UBC ENPH 253 autonomous robot competition.',
    tier: 'completed',
    progress: 1,
    target: 1,
    reward: 'Untitled Spacecraft, 1st of 15 teams',
    completed: '2025',
  },
  {
    title: 'Port a flight stack',
    icon: 'plane',
    description: 'Get ArduPilot flying on the Crazyflie 2.1 with wireless MAVLink.',
    tier: 'completed',
    progress: 1,
    target: 1,
    reward: 'ArduPilot Crazyflie + setup guide',
    completed: '2025',
  },
  {
    title: 'Four engineering roles',
    icon: 'briefcase',
    description: 'Work real engineering roles across research, student teams, and industry.',
    tier: 'completed',
    progress: 4,
    target: 4,
    reward: 'CFAR, Thunderbikes, uOttawa, Reach',
    completed: '2026',
  },
  {
    title: 'Board to fab',
    icon: 'board',
    description: 'Take a PCB I designed through review and into fabrication.',
    tier: 'completed',
    progress: 1,
    target: 1,
    reward: 'Rigid-flex IMU board, 2 cm × 1 cm',
    completed: '2026',
  },
  {
    title: "Dean's List",
    icon: 'grad',
    description: "Make the Dean's List in Engineering Physics.",
    tier: 'completed',
    progress: 1,
    target: 1,
    reward: 'GPA 4.20 / 4.33',
  },
];
