// Profile tab content (src/pages/index.tsx): bio, links, skills, work history.

export const profile = {
  name: 'Yuvraj Cheema',
  callsign: 'YC',
  title: 'Robots, drones and embedded systems',
  classLine: 'Engineering Physics // UBC // Class of 2029',
  degree: 'Engineering Physics, minor in Mathematics, UBC, class of 2029',
  portrait: '/etc/profilePicture.webp',
  resume: 'https://codeberg.org/Yuvraj/Resume/src/branch/main/resume.pdf',
  bio: [
    `I'm an Engineering Physics student at UBC, graduating in 2029 with a minor in Mathematics. I
    like building the whole system myself: the circuit board, the logic in the FPGA, the firmware,
    the control loops, and the tools on the desktop that talk to it. What I care about is that it
    does its one job well. It should be accurate, deterministic, and fast, and it should feel good
    to use.`,
    `At Reach Technologies I reverse-engineered an undocumented marine radar protocol, laid out a
    rigid-flex IMU board, and brought those boards up from the VHDL down to the oscilloscope. On my
    own time I'm building a racing drone from scratch, starting with an ESC that runs sensorless
    field-oriented control in Rust on an ARM Cortex-M33. I picked Rust because I wanted the compiler
    to enforce memory safety in code where a bad pointer can short a phase. I also write the
    dashboard firmware for UBC Thunderbikes' electric motorcycle.`,
    `I'm not interested in new things for their own sake. I would rather take something and make it
    precise, quick, and free of friction. It's the same reason I keep tuning my Arch Linux and
    Neovim setup.`,
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/Yuvrajscheema' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/yuvrajscheema' },
    { label: 'Codeberg', href: 'https://codeberg.org/Yuvraj' },
    { label: 'Email', href: 'mailto:yuvrajscheema@gmail.com' },
  ],
};

/** URL hash for a role, e.g. 'reach-technologies' for /#reach-technologies. */
export const experienceSlug = (e: { name: string }) => e.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export interface Experience {
  name: string;
  role: string;
  url: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
}

// Most recent first — index 0 is selected on load.
// Mirrors master.typ in the resume repo; update that first, then copy across.
export const experiences: Experience[] = [
  {
    name: 'Reach Technologies',
    role: 'Embedded Systems Engineering Co-op',
    url: 'https://www.reachtest.com/',
    location: 'Victoria, BC',
    start: 'May 2026',
    end: 'December 2026',
    bullets: [
      'Reverse-engineered the undocumented network protocol of a Lowrance marine radar from packet captures and lab instruments, enabling raw data capture over UDP multicast without the OEM chartplotter.',
      'Built a C# async/await client that ingests over 4 Mbps of radar data over multicast and records it in the IRIG 106 Chapter 10 format.',
      'Developed a display processor that renders the radar picture live or replayed from a Chapter 10 file, with size normalization, markers, and a lead line, plus command and control over a separate multicast channel, so the radar runs entirely from a laptop.',
      'Designed a rigid-flex IMU PCB (4-layer rigid, 2-layer flex tail) packing an IMU, an LTC4332 SPI-to-differential transceiver, and supporting parts into a 2 cm × 1 cm footprint, with matched, impedance-controlled differential pairs for the long SPI link.',
      'Absorbed a mid-design requirements change, fitting an FPC connector into the already dense board, and carried the design through review and pull requests to fabrication.',
      'Updated the VHDL on a Xilinx Kria SoM to support the new IMU board, accounting for an added SPI word delay and a revised clock rate, and reworked the testbench to validate the new timing.',
      'Ported the Yocto C++ sensor layer to the new IMU part, and containerized the whole Yocto build in Docker so the rest of the team could skip a notoriously painful manual setup.',
      "Enabled on-chip temperature sensing on the Kria K26 in the kernel Kconfig, then wrote a C# class that finds the SoM's IIO device by name and exposes the CPU, FPGA, and LPD temperatures.",
      'Brought up the new IMU boards on an oscilloscope: the MISO lines were dead because unconstrained FPGA pins were holding SS2 and SS3 low. Cutting those pins brought every board to life.',
      'Wrote a real-time 3D orientation viewer in Odin with OpenGL, modelling the product as three coupled rotating assemblies lit with surface normals, launched from the existing C# application and fed live IMU attitude over UDP.',
      'Surveyed long-range camera calibration and presented three papers to the team, recommending a collimator with a spherical model that reduces the 6-DOF pose problem to 3-DOF rotation for the IR cameras. The research fed the plan for a collimator calibration rig.',
      'Gave a team presentation on Nix and reproducible builds.',
    ],
  },
  {
    name: 'UOttawa Mechanical Engineering',
    role: 'Control Systems Engineer Co-op',
    url: 'https://www.uottawa.ca/faculty-engineering/department-mechanical-engineering',
    location: 'Ottawa, ON',
    start: 'January 2025',
    end: 'April 2025',
    bullets: [
      'Implemented and tuned an L1 adaptive controller on a Crazyflie nano-drone, substantially improving its stability and disturbance rejection.',
      "Ported and customized the ArduPilot flight stack in C++ to the Crazyflie 2.1's STM32 flight controller, bringing a mature open-source autopilot and its research tooling to a palm-sized platform.",
      'Integrated an ESP32 as a UART serial bridge, carrying MAVLink wirelessly between the drone and its ground station.',
      'Wrote a step-by-step setup guide so other researchers can reproduce the port.',
      'Worked alongside a PhD student developing reinforcement learning models for satellite-tracking drone swarms.',
    ],
  },
  {
    name: 'UBC Thunderbikes',
    role: 'Firmware Engineer',
    url: 'https://ubcthunderbikes.com/index.html',
    location: 'Vancouver, BC',
    start: 'September 2024',
    end: 'Present',
    bullets: [
      "Streamed LVGL frames straight to display memory over LTDC DMA on the bike's dashboard, cutting display CPU usage from 40% to 12%.",
      'Reasoned through DMA-cache coherency on the STM32 to keep the framebuffer intact under DMA.',
      'Integrated a CAN bus network carrying status messages between the dashboard, VCU, BMS, and charger.',
      'Assembled and tested a Battery Management System for a 100 V pack, with cell-level monitoring across 24 series cells.',
      'Designed a charging solution that removed the need to disassemble the bike to charge it, and contributed to design reviews spanning battery cooling, control systems, and custom electronics.',
    ],
  },
  {
    name: 'UVic CFAR',
    role: 'Intern',
    url: 'https://www.uvic-cfar.com/',
    location: 'Victoria, BC',
    start: 'June 2024',
    end: 'October 2024',
    bullets: [
      'Led a team of five researchers building an emissions analyzer system for small jet engines, owning the project from concept through final presentation.',
      'Grounded the prototype in an extensive literature review and an iterative, data-driven design method.',
      'Performed stoichiometric and gas-flow calculations in MATLAB and Excel to validate engine test results and confirm design accuracy.',
      'Presented the final design and outcomes to a panel of three senior engineers.',
    ],
  },
];
