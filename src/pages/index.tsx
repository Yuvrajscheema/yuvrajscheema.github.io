import Head from 'next/head';
import Image from 'next/image';
import { BookOpen, FileText, GitBranch, Github, Linkedin, Mail, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { D } from '@/components/menu/DoomText';
import PageMeta from '@/components/menu/PageMeta';
import MapStage from '@/components/menu/MapStage';
import PromptBar, { type Prompt } from '@/components/menu/PromptBar';
import { useHashSelect } from '@/components/menu/useHashSelect';
import { useListKeys } from '@/components/menu/useListKeys';
import { experienceSlug, experiences, profile } from '@/data/profile';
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

const JOB_SLUGS = experiences.map(experienceSlug);

// "Items found": the links, as the map's honeycomb of pickups.
const ITEMS: { label: string; href: string; icon: LucideIcon; external?: boolean }[] = [
  { label: 'Resume', href: profile.resume, icon: FileText, external: true },
  { label: 'GitHub', href: link('GitHub'), icon: Github, external: true },
  { label: 'LinkedIn', href: link('LinkedIn'), icon: Linkedin, external: true },
  { label: 'Codeberg', href: link('Codeberg'), icon: GitBranch, external: true },
  { label: 'Email', href: link('Email'), icon: Mail },
  { label: 'Codex', href: '/codex/', icon: BookOpen },
];

/** A role is ongoing if it says Present or ends this month or later. */
const ongoing = (end: string) =>
  end === 'Present' || new Date(`1 ${end}`).getTime() >= new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime();

// Oldest first, left to right, like a progress track.
const TIMELINE = [...experiences].reverse();

const Profile: MenuPage = () => {
  const [selected, setSelected] = useHashSelect(JOB_SLUGS);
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

      <section className="map" aria-label="Overview">
        <MapStage
          src="/models/robot.glb"
          alt="3D model of the Untitled Spacecraft rescue robot, coloured like a game map"
          orientation="0deg -90deg 0deg"
        />

        <div className="objective">
          <p className="objective-label"><D>Objective</D></p>
          <div className="objective-row">
            <span className="objective-gem">
              <span className="objective-photo">
                <Image src={profile.portrait} alt={`${profile.name}, Engineering Physics student`} fill sizes="120px" priority style={{ objectFit: 'cover' }} />
              </span>
            </span>
            <div>
              <h1 className="objective-title"><D>{profile.name}</D></h1>
              <ul className="objective-steps">
                <li>{profile.title}</li>
                <li>{profile.degree}</li>
                <li>Now: {experiences[0].role} at {experiences[0].name}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="service-track">
          <p className="service-label"><D>Service record</D></p>
          <ol className="service-bar">
            {TIMELINE.map((exp) => (
              <li key={exp.name}>
                <a
                  href={`#${experienceSlug(exp)}`}
                  onClick={() => document.getElementById('record')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  title={`${exp.name}, ${exp.start} to ${exp.end}`} aria-label={`${exp.name}, ${exp.start} to ${exp.end}`}>
                  {[0, 1, 2, 3].map((k) => (
                    <span key={k} className={ongoing(exp.end) && k === 3 ? 'is-now' : undefined} />
                  ))}
                </a>
              </li>
            ))}
          </ol>
        </div>

        <nav className="items" aria-label="Links">
          <p className="items-label"><D>Items found</D></p>
          <ul className="items-grid">
            {ITEMS.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                {external ? (
                  <a className="item" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                    <Icon size={22} aria-hidden="true" />
                  </a>
                ) : (
                  <Link className="item" href={href} aria-label={label} title={label}>
                    <Icon size={22} aria-hidden="true" />
                  </Link>
                )}
              </li>
            ))}
            <li aria-hidden="true"><span className="item is-unknown">?</span></li>
            <li aria-hidden="true"><span className="item is-unknown">?</span></li>
          </ul>
        </nav>
      </section>

      <div className="profile">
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

          <section className="frame" id="record" aria-labelledby="record-title">
            <h2 id="record-title" className="frame-head">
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
                  <span>{job.location}</span>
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
        </div>
      </div>

      <PromptBar prompts={prompts} />
    </>
  );
};

Profile.menu = { tab: 'profile' };

export default Profile;
