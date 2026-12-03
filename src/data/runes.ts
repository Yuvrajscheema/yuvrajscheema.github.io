// Runes tab content (src/pages/runes.tsx): achievements, shown like the rune
// screen. DRAFTED FROM THE PORTFOLIO — edit freely.
//
// As in the game, three runes are equipped: set `equipped: true` on your top
// three. They fill the slots at the top in array order (slot 1, 2, 3); the
// catalog below lists every rune.
// `source` is an Arsenal slug or an experience name from profile.ts.

export type RuneIcon = 'trophy' | 'radar' | 'drone' | 'medal' | 'team' | 'gauge' | 'probe' | 'wrench' | 'ghost' | 'timer' | 'board';

export interface Rune {
  slug: string;
  name: string;
  icon: RuneIcon;
  /** When it was earned, e.g. '2025'. */
  earned: string;
  /** What the achievement is, one or two sentences. */
  description: string;
  /** How it was earned: shown as the rune trial. */
  trial: string;
  source: string;
  equipped?: boolean;
}

export const runes: Rune[] = [
  {
    slug: 'robot-summer-champion',
    name: 'Robot Summer Champion',
    icon: 'trophy',
    earned: '2025',
    description: 'First place out of 15 teams in UBC Engineering Physics\' robot summer competition.',
    trial: 'Design, build and program an autonomous fire-rescue robot from scratch in six weeks.',
    source: 'untitled-spacecraft',
    equipped: true,
  },
  {
    slug: 'flight-stack-ported',
    name: 'Flight Stack Ported',
    icon: 'drone',
    earned: '2025',
    description: 'ArduPilot running on the Crazyflie 2.1 nano-drone, with wireless MAVLink over an ESP32 bridge.',
    trial: "Adapt ArduPilot's C++ to the Crazyflie's STM32 flight controller and fly it.",
    source: 'ardupilot-crazyflie',
    equipped: true,
  },
  {
    slug: 'radar-unlocked',
    name: 'Radar Unlocked',
    icon: 'radar',
    earned: '2026',
    description: 'Raw data from a Lowrance marine radar, captured and controlled from a laptop without the OEM chartplotter.',
    trial: "Reverse-engineer the radar's network protocol and ingest over 4 Mbps of multicast data.",
    source: 'Reach Technologies',
    equipped: true,
  },
  {
    slug: 'regional-contender',
    name: 'Regional Contender',
    icon: 'medal',
    earned: 'High school',
    description: 'Fourth place at the FIRST Robotics Canadian Pacific Regional.',
    trial: "Lead programming on the school's competition robot for two seasons.",
    source: 'first-robotics',
  },
  {
    slug: 'squad-leader',
    name: 'Squad Leader',
    icon: 'team',
    earned: '2024',
    description: 'Led a team of five researchers building an emissions analyzer for small jet engines.',
    trial: 'Take the project from concept to a final presentation before three senior engineers.',
    source: 'UVic CFAR',
  },
  {
    slug: 'frame-budget',
    name: 'Frame Budget',
    icon: 'gauge',
    earned: '2025',
    description: "Cut the Thunderbikes dashboard's CPU load from 40% to 12%.",
    trial: 'Stream LVGL frames straight to display memory over LTDC DMA, keeping the cache coherent.',
    source: 'UBC Thunderbikes',
  },
  {
    slug: 'dead-lines-revived',
    name: 'Dead Lines Revived',
    icon: 'probe',
    earned: '2026',
    description: 'Brought a batch of new IMU boards to life after every MISO line read flat.',
    trial: 'Trace it on the oscilloscope to unconstrained FPGA pins holding the slave selects low.',
    source: 'Reach Technologies',
  },
  {
    slug: 'standard-issue',
    name: 'Standard Issue',
    icon: 'wrench',
    earned: '2025',
    description: 'WifiTuner, a browser-based PID tuner, ended up on almost every robot at robot summer.',
    trial: 'Build a tool other teams choose to use over their own.',
    source: 'esp32-wifituner',
  },
  {
    slug: 'ghost-in-the-flash',
    name: 'Ghost in the Flash',
    icon: 'ghost',
    earned: '2025',
    description: 'Days before robot summer, the robot crashed at random. Every stack trace ended in a PWM call on pins the ESP32 ties directly to flash.',
    trial: 'Cut traces and hand-rewire the board on competition day, then win.',
    source: 'untitled-spacecraft',
  },
  {
    slug: 'under-budget',
    name: 'Under Budget',
    icon: 'timer',
    earned: '2026',
    description: 'A sensorless FOC loop that runs in under 9 µs against a 40 µs budget, with no interrupts.',
    trial: 'Sample all three phase currents over DMA, triggered on every PWM underflow.',
    source: 'drone-from-scratch',
  },
  {
    slug: 'sent-to-fab',
    name: 'Sent to Fab',
    icon: 'board',
    earned: '2026',
    description: 'A rigid-flex IMU board, 2 cm by 1 cm, through design review and pull requests to fabrication.',
    trial: 'Fit an FPC connector into an already dense board after the requirements change mid-design.',
    source: 'Reach Technologies',
  },
];
