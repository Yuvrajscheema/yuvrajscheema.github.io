// Suit tab content (src/pages/suit.tsx): skills, shown like the suit upgrade
// screen. Each category is an upgrade tree; each skill is an upgrade.
//
// `used` lists where the skill was put to work: an Arsenal slug (links to
// that project) or an experience name from profile.ts (links to Profile).

export type SuitIcon = 'firmware' | 'hardware' | 'control' | 'systems' | 'software';

export interface SuitUpgrade {
  name: string;
  used: string[];
}

export interface SuitTree {
  slug: string;
  name: string;
  icon: SuitIcon;
  /** Colour of this group's arc on the crystal wheel. */
  tone: string;
  summary: string;
  upgrades: SuitUpgrade[];
}

export const suit: SuitTree[] = [
  {
    slug: 'firmware',
    name: 'Firmware',
    icon: 'firmware',
    tone: '#9ccf4a',
    summary: 'Code that runs on the metal: microcontrollers, RTOS tasks and drivers.',
    upgrades: [
      { name: 'C', used: ['ardupilot-crazyflie'] },
      { name: 'C++', used: ['untitled-spacecraft', 'ardupilot-crazyflie', 'Reach Technologies'] },
      { name: 'Rust', used: ['drone-from-scratch', 'untitled-spacecraft'] },
      { name: 'FreeRTOS', used: ['untitled-spacecraft'] },
      { name: 'STM32', used: ['UBC Thunderbikes', 'ardupilot-crazyflie'] },
      { name: 'ESP32', used: ['untitled-spacecraft', 'esp32-wifituner', 'ardupilot-crazyflie'] },
      { name: 'DMA', used: ['drone-from-scratch', 'untitled-spacecraft', 'UBC Thunderbikes'] },
      { name: 'LVGL', used: ['UBC Thunderbikes'] },
    ],
  },
  {
    slug: 'hardware',
    name: 'Hardware',
    icon: 'hardware',
    tone: '#5fcbe4',
    summary: 'Boards from schematic to bring-up, and the logic inside the FPGA.',
    upgrades: [
      { name: 'KiCad', used: ['drone-from-scratch', 'untitled-spacecraft'] },
      { name: 'Altium', used: ['Reach Technologies'] },
      { name: 'Rigid-flex PCB', used: ['Reach Technologies'] },
      { name: 'Oscilloscope bring-up', used: ['Reach Technologies'] },
      { name: 'VHDL', used: ['Reach Technologies'] },
      { name: 'Three-phase inverter', used: ['drone-from-scratch'] },
      { name: 'BMS assembly', used: ['UBC Thunderbikes'] },
    ],
  },
  {
    slug: 'control',
    name: 'Control',
    icon: 'control',
    tone: '#f2a25e',
    summary: 'Loops that keep motors, robots and drones where they should be.',
    upgrades: [
      { name: 'PID', used: ['untitled-spacecraft', 'esp32-wifituner'] },
      { name: 'L1 adaptive', used: ['UOttawa Mechanical Engineering'] },
      { name: 'Field-oriented control', used: ['drone-from-scratch'] },
      { name: 'Back-EMF observer', used: ['drone-from-scratch'] },
      { name: 'Inverse kinematics', used: ['untitled-spacecraft'] },
      { name: 'MATLAB', used: ['UVic CFAR'] },
    ],
  },
  {
    slug: 'systems',
    name: 'Systems',
    icon: 'systems',
    tone: '#e2dc6c',
    summary: 'Buses, protocols and builds that tie the pieces together.',
    upgrades: [
      { name: 'CAN bus', used: ['UBC Thunderbikes'] },
      { name: 'SPI', used: ['Reach Technologies'] },
      { name: 'MAVLink', used: ['ardupilot-crazyflie'] },
      { name: 'UDP multicast', used: ['Reach Technologies'] },
      { name: 'ArduPilot', used: ['ardupilot-crazyflie'] },
      { name: 'Yocto', used: ['Reach Technologies'] },
      { name: 'Docker', used: ['Reach Technologies'] },
      { name: 'Linux', used: ['dotfiles', 'Reach Technologies'] },
      { name: 'Nix', used: ['Reach Technologies'] },
    ],
  },
  {
    slug: 'software',
    name: 'Software',
    icon: 'software',
    tone: '#a99be6',
    summary: 'Tools, viewers and models that run on the desktop side.',
    upgrades: [
      { name: 'Python', used: ['machine-learning-robot', 'ardupilot-crazyflie'] },
      { name: 'C#', used: ['Reach Technologies'] },
      { name: 'Odin', used: ['Reach Technologies'] },
      { name: 'OpenGL', used: ['Reach Technologies'] },
      { name: 'ROS', used: ['machine-learning-robot'] },
      { name: 'Java', used: ['first-robotics'] },
      { name: 'Lua', used: ['neovim-config'] },
    ],
  },
];
