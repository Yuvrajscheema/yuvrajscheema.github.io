import Head from 'next/head';
import Image from 'next/image';
import { useState } from 'react';
import { D } from '@/components/menu/DoomText';
import Hex from '@/components/menu/Hex';
import PageMeta from '@/components/menu/PageMeta';
import Plate from '@/components/menu/Plate';
import PromptBar, { type Prompt } from '@/components/menu/PromptBar';
import { useListKeys } from '@/components/menu/useListKeys';
import { experiences, profile, skillTrees } from '@/data/profile';
import type { MenuPage } from './_app';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: 'https://yuvrajscheema.github.io',
  jobTitle: 'Engineering Physics Student',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'University of British Columbia' },
  sameAs: ['https://linkedin.com/in/yuvrajscheema', 'https://github.com/yuvrajscheema'],
  knowsAbout: [
    'Embedded Systems', 'Control Systems', 'Robotics', 'Firmware Development',
    'PCB Design', 'C++', 'Rust', 'Python',
  ],
};

const link = (label: string) => profile.links.find((l) => l.label === label)!.href;

const prompts: Prompt[] = [
  { key: 'R', label: 'Resume', href: profile.resume, external: true },
  { key: 'G', label: 'GitHub', href: link('GitHub'), external: true },
  { key: 'L', label: 'LinkedIn', href: link('LinkedIn'), external: true },
  { key: 'M', label: 'Email', href: link('Email') },
];

const Profile: MenuPage = () => {
  const [selected, setSelected] = useState(0);
  useListKeys(experiences.length, selected, setSelected);
  const job = experiences[selected];

  return (
    <>
      <PageMeta
        title="Embedded Systems & Robotics"
        description="Yuvraj Cheema — Engineering Physics student at UBC building robots, drones, and embedded systems. Projects and experience in firmware, control systems, and PCB design."
        path="/"
        image={profile.portrait}
      />
      <Head>
        <meta name="google-site-verification" content="DgzOS3oNMuUQ4Y1sU7x860SgyvsYvnd1BCWQLFu0KT8" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      <Plate crumb="Portfolio / Profile" title={profile.name} />

      <div className="profile">
        <aside className="frame profile-card">
          <h2 className="frame-head">
            <D>Operator</D>
          </h2>
          <div className="inset profile-portrait">
            <Image
              src={profile.portrait}
              alt={`${profile.name}, Engineering Physics student`}
              fill
              sizes="(max-width: 900px) 70vw, 340px"
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
          <dl className="profile-stats">
            <div>
              <dt>Studying</dt>
              <dd>Engineering Physics, UBC</dd>
            </div>
            <div>
              <dt>Graduating</dt>
              <dd>2029</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>{profile.title}</dd>
            </div>
            <div>
              <dt>Now at</dt>
              <dd>{experiences[0].name}</dd>
            </div>
          </dl>
        </aside>

        <div className="profile-body">
          <section className="frame" aria-labelledby="dossier">
            <h2 id="dossier" className="frame-head">
              <D>Dossier</D>
            </h2>
            <div className="profile-bio">
              {profile.bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </section>

          <section className="frame" aria-labelledby="record">
            <h2 id="record" className="frame-head">
              <D>Service record</D>
            </h2>
            <div className="record">
              <ul className="record-list" role="tablist" aria-label="Work history">
                {experiences.map((exp, i) => (
                  <li key={exp.name}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={i === selected}
                      className={`row${i === selected ? ' is-selected' : ''}`}
                      onClick={() => setSelected(i)}
                    >
                      <span className="row-text">
                        <span className="row-name"><D>{exp.name}</D></span>
                        <span className="row-sub">{exp.start} to {exp.end}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              <div role="tabpanel" className="record-detail" key={job.name}>
                <h3 className="record-role"><D>{job.role}</D></h3>
                <p className="record-meta">
                  <a href={job.url} target="_blank" rel="noopener noreferrer">{job.name}</a>
                  <span>{job.start} to {job.end}</span>
                </p>
                <ul className="record-bullets">
                  {job.bullets.map((b) => (
                    <li key={b.slice(0, 32)}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="frame" aria-labelledby="upgrades">
            <h2 id="upgrades" className="frame-head">
              <D>Upgrades</D>
            </h2>
            <ul className="upgrades">
              {skillTrees.map((tree) => (
                <li className="upgrade" key={tree.name}>
                  <Hex size="sm">
                    <span className="upgrade-initial">{tree.name[0]}</span>
                  </Hex>
                  <div className="upgrade-body">
                    <h3 className="upgrade-name"><D>{tree.name}</D></h3>
                    <ul className="tags">
                      {tree.skills.map((s) => (
                        <li key={s} className="tag">{s}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <PromptBar prompts={prompts} />
    </>
  );
};

Profile.menu = { tab: 'profile' };

export default Profile;
