// Arsenal tab content (src/pages/arsenal.tsx): every project, shown like the
// weapon list. Order here is the order in the list; slot numbers (1–9) are
// assigned by position and double as keyboard shortcuts.

/** Icon names map to lucide-react icons in src/components/menu/icons.tsx. */
export type ArsenalIcon = 'robot' | 'drone' | 'cpu' | 'brain' | 'gauge' | 'trophy' | 'terminal' | 'layers' | 'book';

export interface ArsenalMod {
  /** Short name of the subsystem, shown like a weapon mod. */
  name: string;
  /** One sentence on what it does. */
  detail: string;
}

export interface ArsenalEntry {
  /** URL-safe id, used for /arsenal/#<slug> deep links. */
  slug: string;
  name: string;
  /** Short class line under the name, e.g. 'Autonomous robot'. */
  type: string;
  icon: ArsenalIcon;
  /** Image under public/; projects without one show a schematic placeholder. */
  image?: string;
  description: string;
  status: 'Operational' | 'In development';
  year: string;
  /** Technologies, shown as the loadout. */
  tech: string[];
  /** Up to ~3 key subsystems, shown as mods. */
  mods?: ArsenalMod[];
  /** Award / result line, shown as the mastery. */
  mastery?: string;
  /** Internal write-up page, e.g. '/untitled_spacecraft/'. */
  pagePath?: string;
  /** Source repository. */
  source?: string;
  /** Other external link (team site, docs). */
  external?: { label: string; href: string };
}

export const arsenal: ArsenalEntry[] = [
  {
    slug: 'untitled-spacecraft',
    name: 'Untitled Spacecraft',
    type: 'Autonomous rescue robot',
    icon: 'robot',
    image: '/projects/robot.webp',
    description:
      'An autonomous fire-rescue robot designed and built from scratch in six weeks for UBC Engineering Physics\' annual "robot summer" competition, where it took first place against 15 teams.',
    status: 'Operational',
    year: '2025',
    tech: ['ESP32', 'ESP-IDF 5', 'FreeRTOS', 'C++', 'Rust', 'DMA', 'I2C', 'KiCad', 'Onshape', '3D printing'],
    mods: [
      {
        name: '2 MHz IR sampling',
        detail: 'Analog IR sampled over DMA at 2 MHz, against the ~20 kHz of polling, feeding a real-time convolution to lock onto IR beacons.',
      },
      {
        name: 'Two-zone line follower',
        detail: 'A PID error built from two IR sensors half a tape width apart, kept linear across both zones.',
      },
      {
        name: 'Spline arm kinematics',
        detail: 'Cubic spline inverse kinematics for the three-axis arm: trajectory maths from ~2 µs to 350 ns.',
      },
    ],
    mastery: 'First place, UBC ENPH robot summer competition',
    pagePath: '/untitled_spacecraft/',
    source: 'https://github.com/enphx/firmware',
  },
  {
    slug: 'ardupilot-crazyflie',
    name: 'ArduPilot Crazyflie',
    type: 'Nano-drone flight stack',
    icon: 'drone',
    image: '/projects/cf2.webp',
    description:
      'A port of the ArduPilot flight stack to the Crazyflie 2.1 nano-drone, using an ESP32 serial bridge for wireless MAVLink. It brings a stable, open-source flight stack — and its huge ecosystem of research tooling — to palm-sized hardware.',
    status: 'Operational',
    year: '2025',
    tech: ['C', 'C++', 'Python', 'UART', 'MAVLink'],
    mods: [
      {
        name: 'ArduPilot port',
        detail: "ArduPilot customized in C++ to run on the Crazyflie's STM32 flight controller.",
      },
      {
        name: 'ESP32 MAVLink bridge',
        detail: 'A UART serial bridge carrying MAVLink wirelessly to the ground station.',
      },
    ],
    pagePath: '/ardupilot_crazyflie/',
    source: 'https://github.com/Yuvrajscheema/crazyflie-arducopter-setup',
    external: {
      label: 'Setup guide',
      href: 'https://github.com/Yuvrajscheema/crazyflie-arducopter-setup/blob/main/guide_to_ardupilot_on_crazyflie.pdf',
    },
  },
  {
    slug: 'drone-from-scratch',
    name: 'Drone From Scratch',
    type: 'Racing drone + custom ESC',
    icon: 'cpu',
    description:
      'An ongoing quest to build a racing drone entirely from scratch, starting with a custom three-phase ESC (25 kHz, 20 A) driving a BLDC motor toward 13,000 rpm. It runs sensorless field-oriented control in Rust on an ARM Cortex-M33.',
    status: 'In development',
    year: '2026',
    tech: ['Rust', 'ARM Cortex-M33', 'RP2350 PIO', 'DMA', 'KiCad'],
    mods: [
      {
        name: 'Sensorless FOC',
        detail: 'Field-oriented control without hall sensors, estimating rotor position with a back-EMF state observer.',
      },
      {
        name: 'Interrupt-free loop',
        detail: 'Phase-current ADCs fire on each PWM underflow and PIO DREQs sample all three legs over DMA, keeping the loop under 9 µs against a 40 µs budget.',
      },
      {
        name: 'Three-phase ESC board',
        detail: 'A custom three-phase inverter, 25 kHz and 20 A, designed in KiCad.',
      },
    ],
    source: 'https://codeberg.org/Yuvraj/rp_pi_esc_firmware',
  },
  {
    slug: 'machine-learning-robot',
    name: 'Machine Learning Robot',
    type: 'Simulated autonomous driver',
    icon: 'brain',
    description:
      'A Python and ROS codebase built for the ENPH 353 simulated robot competition, combining YOLO object detection, CNNs, and imitation learning to drive the course autonomously.',
    status: 'Operational',
    year: '2025',
    tech: ['Python', 'ROS', 'YOLO', 'CNN'],
    mods: [
      {
        name: 'Fourier neural operators',
        detail: 'A course presentation, with a partner, on neural networks that learn the solution operators of PDEs.',
      },
    ],
    source: 'https://github.com/ELM-ERS/ENPH353_Comp',
  },
  {
    slug: 'esp32-wifituner',
    name: 'ESP32 WifiTuner',
    type: 'Wireless PID tuning tool',
    icon: 'gauge',
    description:
      'A Wi-Fi tuning tool for any control system: adjust PID gains from a browser and watch target against actual response live, with no reflashing. Written on a ferry instead of tuning by potentiometer, open-sourced to the class, and within a week nearly every team in robot summer was using it.',
    status: 'Operational',
    year: '2025',
    tech: ['C++', 'ESP32', 'HTML', 'JS', 'WebSockets'],
    source: 'https://github.com/Yuvrajscheema/wifiTuning',
  },
  {
    slug: 'first-robotics',
    name: 'FIRST Robotics',
    type: 'Competition robot',
    icon: 'trophy',
    description:
      "Two years as lead programmer of my high school's robotics team, building a competition robot with ML-based object detection.",
    status: 'Operational',
    year: '2022–2023',
    tech: ['Java', 'ML'],
    mastery: '4th place, Canadian Pacific Regional',
    external: { label: 'Team site', href: 'https://reybots.ca' },
  },
  {
    slug: 'neovim-config',
    name: 'Neovim Configuration',
    type: 'Editor setup',
    icon: 'terminal',
    description: 'My custom Neovim configuration, tailored for developing in C, C++, Python, and Rust.',
    status: 'Operational',
    year: 'Ongoing',
    tech: ['Lua', 'Vimscript'],
    source: 'https://github.com/Yuvrajscheema/nvim',
  },
  {
    slug: 'dotfiles',
    name: 'Dotfiles',
    type: 'Arch Linux desktop',
    icon: 'layers',
    description: 'My minimalist Arch Linux setup, built around Hyprland and Quickshell.',
    status: 'Operational',
    year: 'Ongoing',
    tech: ['QML', 'Bash'],
    source: 'https://codeberg.org/Yuvraj/dotfiles',
  },
  {
    slug: 'markdown-notes',
    name: 'Markdown Notes',
    type: 'Knowledge base',
    icon: 'book',
    description:
      "The Obsidian vault of notes I've kept throughout Engineering Physics — everything from circuits to control theory.",
    status: 'Operational',
    year: 'Ongoing',
    tech: ['LaTeX', 'Markdown'],
    source: 'https://github.com/Yuvrajscheema/notes',
  },
];
