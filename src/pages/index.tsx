import { AnimatePresence, motion } from 'framer-motion';
import Head from 'next/head';
import Image from 'next/image';
import { useState } from 'react';
import PageMeta from '@/components/menu/PageMeta';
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

      <div className="profile">
        {/* ── Identity card ─────────────────────────── */}
        <aside className="profile-card panel">
          <div className="profile-portrait">
            <Image
              src={profile.portrait}
              alt={`${profile.name}, Engineering Physics student`}
              fill
              sizes="(max-width: 900px) 60vw, 320px"
              priority
              style={{ objectFit: 'cover' }}
            />
            <span className="profile-portrait-scan" aria-hidden="true" />
          </div>
          <p className="eyebrow">Operator</p>
          <h1 className="profile-name">{profile.name}</h1>
          <p className="profile-class">{profile.classLine}</p>

          <dl className="profile-stats">
            <div>
              <dt>Specialization</dt>
              <dd>{profile.title}</dd>
            </div>
            <div>
              <dt>Current deployment</dt>
              <dd>{experiences[0].name}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className="is-online">Online</dd>
            </div>
          </dl>

          <div className="profile-links">
            {profile.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="btn btn-ghost"
                {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {l.label}
              </a>
            ))}
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn">
              Resume
            </a>
          </div>
        </aside>

        <div className="profile-body">
          {/* ── Dossier ─────────────────────────────── */}
          <section className="panel" aria-labelledby="dossier-heading">
            <h2 id="dossier-heading" className="panel-title">Dossier</h2>
            {profile.bio.map((p) => (
              <p className="profile-bio" key={p.slice(0, 24)}>{p}</p>
            ))}
          </section>

          {/* ── Service record (experience) ─────────── */}
          <section className="panel" aria-labelledby="record-heading">
            <h2 id="record-heading" className="panel-title">
              Service Record
              <span className="panel-count">{experiences.length} deployments</span>
            </h2>
            <div className="record">
              <ul className="record-list" role="tablist" aria-label="Work history">
                {experiences.map((exp, i) => (
                  <li key={exp.name}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={i === selected}
                      className={`list-item${i === selected ? ' is-selected' : ''}`}
                      onClick={() => setSelected(i)}
                    >
                      <span className="list-item-index">{String(i + 1).padStart(2, '0')}</span>
                      <span className="list-item-text">
                        <span className="list-item-name">{exp.name}</span>
                        <span className="list-item-sub">{exp.start} – {exp.end}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={job.name}
                  role="tabpanel"
                  className="record-detail"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="eyebrow">{job.start} – {job.end}</p>
                  <h3 className="record-role">{job.role}</h3>
                  <a href={job.url} target="_blank" rel="noopener noreferrer" className="record-org">
                    {job.name}
                  </a>
                  <ul className="record-bullets">
                    {job.bullets.map((b) => (
                      <li key={b.slice(0, 32)}>{b}</li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* ── Upgrades (skills) ───────────────────── */}
          <section className="panel" aria-labelledby="upgrades-heading">
            <h2 id="upgrades-heading" className="panel-title">Upgrades</h2>
            <div className="upgrades">
              {skillTrees.map((tree) => (
                <div className="upgrade-tree" key={tree.name}>
                  <h3 className="upgrade-tree-name">{tree.name}</h3>
                  <ul>
                    {tree.skills.map((s) => (
                      <li key={s} className="upgrade">
                        <span className="upgrade-pip" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

Profile.menu = { tab: 'profile', hints: [[['↑', '↓'], 'Service record']] };

export default Profile;
