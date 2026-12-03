import ProjectLayout from '@/components/ProjectLayout';
import type { MenuPage } from './_app';

/**
 * Project page: /ardupilot_crazyflie
 * See src/pages/untitled_spacecraft.tsx for the template documentation.
 */
const ArdupilotCrazyflie: MenuPage = () => {
  return (
    <ProjectLayout
      arsenalSlug="ardupilot-crazyflie"
      path="/ardupilot_crazyflie/"
      title="ArduPilot Crazyflie"
      description="A port of the ArduPilot flight stack to the Crazyflie 2.1 nano-drone, using an ESP32 serial bridge for wireless MAVLink — bringing a stable, open-source flight stack and its research ecosystem to palm-sized hardware."
      image="/projects/cf2.webp"
      tech={['C', 'C++', 'Python', 'UART']}
      github="https://github.com/Yuvrajscheema/crazyflie-arducopter-setup"
      resource={{
        label: 'Setup Guide (PDF)',
        href: 'https://github.com/Yuvrajscheema/crazyflie-arducopter-setup/blob/main/guide_to_ardupilot_on_crazyflie.pdf',
      }}
      timeframe="2025"
    >
      <section>
        <h2>Overview</h2>
        <p>
          The Crazyflie 2.1 is a palm-sized quadrotor used in research labs everywhere, but its
          stock firmware keeps it walled off from the wider open-source autopilot ecosystem.
          During my co-op at the University of Ottawa, I ported ArduPilot to it, giving a widely
          used research platform a mature flight stack along with its tooling and its community
          of packages.
        </p>
      </section>

      <section>
        <h2>How It Works</h2>
        <ul>
          <li>
            I ported and customized the ArduPilot firmware in C++ to run on the
            Crazyflie&apos;s STM32 flight controller.
          </li>
          <li>
            I added an ESP32 as a serial bridge over UART, carrying MAVLink wirelessly
            between the drone and its ground station.
          </li>
          <li>
            I documented the full setup in a step-by-step guide (linked above) so other
            researchers can reproduce it.
          </li>
        </ul>
      </section>
    </ProjectLayout>
  );
};

ArdupilotCrazyflie.menu = { tab: 'arsenal' };

export default ArdupilotCrazyflie;
