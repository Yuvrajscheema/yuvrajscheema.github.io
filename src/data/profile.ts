// Profile tab content (src/pages/index.tsx): bio, links, skills, work history.

export const profile = {
  name: 'Yuvraj Cheema',
  callsign: 'YC',
  title: 'Embedded Systems & Robotics',
  classLine: 'Engineering Physics // UBC // Class of 2029',
  portrait: '/etc/profilePicture.webp',
  resume: 'https://codeberg.org/Yuvraj/Resume/src/branch/main/resume.pdf',
  bio: [
    `I'm an Engineering Physics student at UBC (Class of 2029). The work I've found most rewarding
    has always been the projects where I had to build the whole system myself, from the firmware
    and the control loops up to the circuit boards they run on. Right now that means
    reverse-engineering marine radar protocols, laying out rigid-flex PCBs, and bringing up sensor
    boards from the VHDL down to the oscilloscope as an embedded systems co-op at Reach
    Technologies.`,
    `Outside of work, I'm building a racing drone from scratch: a custom three-phase ESC running
    sensorless field-oriented control, written in Rust on an ARM Cortex-M33. I chose Rust because
    I wanted to deepen my low-level systems programming with a language that enforces safe memory
    management. When I'm not on that, I'm writing dashboard firmware for UBC Thunderbikes' electric
    motorcycle or refining my Arch Linux and Neovim setup. The theme across all of it is the same:
    real-time systems that stay reliable, deterministic, and fast under real-world constraints.`,
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/Yuvrajscheema' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/yuvrajscheema' },
    { label: 'Codeberg', href: 'https://codeberg.org/Yuvraj' },
    { label: 'Email', href: 'mailto:yuvrajscheema@gmail.com' },
  ],
};

// Shown like suit upgrade trees: one group per discipline.
export const skillTrees: { name: string; skills: string[] }[] = [
  { name: 'Firmware', skills: ['C', 'C++', 'Rust', 'FreeRTOS', 'STM32', 'ESP32'] },
  { name: 'Hardware', skills: ['KiCad', 'Rigid-flex PCB', 'Oscilloscope bring-up', 'VHDL'] },
  { name: 'Control', skills: ['PID', 'L1 adaptive', 'Field-oriented control', 'MATLAB'] },
  { name: 'Systems', skills: ['CAN bus', 'MAVLink', 'ArduPilot', 'Yocto', 'Docker', 'Linux'] },
  { name: 'Software', skills: ['Python', 'C#', 'Odin', 'OpenGL', 'ROS'] },
];

export interface Experience {
  name: string;
  role: string;
  url: string;
  start: string;
  end: string;
  bullets: string[];
}

// Most recent first — index 0 is selected on load.
export const experiences: Experience[] = [
  {
    name: 'Reach Technologies',
    role: 'Embedded Systems Engineering Co-op',
    url: 'https://www.reachtest.com/',
    start: 'May 2026',
    end: 'December 2026',
    bullets: [
      'Reverse-engineered the network protocol of a Lowrance marine radar, enabling raw data capture over UDP without the OEM chartplotter.',
      'Built a C# async/await client that ingests over 4 Mbps of radar data via multicast and records it in the IRIG 106 Chapter 10 format.',
      'Developed a live and playback radar display processor with size normalization, markers, and a lead line, plus command and control over a separate multicast channel — the radar can be operated entirely from a laptop.',
      'Designed a rigid-flex IMU PCB (4-layer rigid, 2-layer flex) packing an IMU, an LTC4332 transceiver, and supporting passives into a 2 cm × 1 cm footprint with impedance-matched differential pairs.',
      'Updated the VHDL on a Xilinx Kria SoM to support a new IMU board, accounting for an added SPI word delay and a revised clock rate, and reworked the testbench to validate the new timing.',
      'Ported the Yocto C++ sensor layer to the new IMU part, and containerized the whole Yocto build in Docker so the rest of the team could skip a notoriously painful manual setup.',
      'Brought up the new IMU boards on an oscilloscope: the MISO lines were dead because unconstrained FPGA pins were holding SS2 and SS3 low. Cutting those pins brought every board to life.',
      'Wrote a real-time 3D orientation viewer in Odin with OpenGL, modelling the product as three coupled rotating assemblies lit with surface normals, launched from the existing C# application and fed live IMU attitude over UDP.',
    ],
  },
  {
    name: 'UOttawa Mechanical Engineering',
    role: 'Control Systems Engineer Co-op',
    url: 'https://www.uottawa.ca/faculty-engineering/department-mechanical-engineering',
    start: 'January 2025',
    end: 'April 2025',
    bullets: [
      'Implemented and tuned an L1 adaptive controller on a Crazyflie nano-drone, significantly improving its resilience and stability against external disturbances.',
      'Worked alongside a PhD student to develop novel reinforcement learning models for satellite-tracking drone swarms.',
      'Ported and adapted the ArduPilot firmware to the Crazyflie 2.1 in C++, bringing a robust, open-source flight stack to a widely used research and educational quadrotor.',
      'Integrated an ESP32 as a serial bridge over UART, enabling wireless MAVLink communication between the drone and its ground station.',
    ],
  },
  {
    name: 'UBC Thunderbikes',
    role: 'Firmware Engineer',
    url: 'https://ubcthunderbikes.com/index.html',
    start: 'September 2024',
    end: 'Present',
    bullets: [
      "Streamed LVGL frames directly to display memory over LTDC DMA for the bike's dashboard, cutting CPU usage from 40% to 12%, while ensuring DMA-cache coherency on the STM32 to keep display data intact.",
      'Integrated a CAN bus network carrying status messages between the dashboard, VCU, BMS, and charger.',
      'Assembled and tested a Battery Management System for a 100V motorcycle battery, with cell-level monitoring across 24 series cells.',
      'Designed a charging solution that removed the need to disassemble the bike, and contributed to design reviews spanning battery cooling, control systems, and custom electronics.',
    ],
  },
  {
    name: 'UVic CFAR',
    role: 'Intern',
    url: 'https://www.uvic-cfar.com/',
    start: 'June 2024',
    end: 'October 2024',
    bullets: [
      'Led a team of five researchers developing an emissions analyzer system for small jet engines, overseeing the project from concept to final presentation.',
      'Designed a reliable prototype grounded in an extensive literature review and an iterative, data-driven design methodology.',
      'Performed stoichiometric and gas flow calculations in Excel and MATLAB to validate engine test results and confirm design accuracy.',
      'Presented final designs and project outcomes to a panel of three senior engineers.',
    ],
  },
];
