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
      description="ArduPilot ported to the Crazyflie 2.1 nano-drone, with an ESP32 bridge carrying MAVLink to the ground station."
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
          The Crazyflie 2.1 is a palm-sized quadrotor that a lot of research labs use, but its
          stock firmware doesn&apos;t run ArduPilot, so none of ArduPilot&apos;s tools or packages
          work with it. During my co-op at the University of Ottawa I ported ArduPilot to it, so
          a drone that fits in your hand can run a mature autopilot and everything built around
          it.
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
