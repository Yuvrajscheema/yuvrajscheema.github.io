import Head from 'next/head';
import { FC } from 'react';
import { profile } from '@/data/profile';

const SITE = 'https://yuvrajscheema.github.io';

interface PageMetaProps {
  /** Page <title> prefix; " | Yuvraj Cheema" is appended unless it is the name itself. */
  title: string;
  description: string;
  /** Canonical path with trailing slash, e.g. '/arsenal/'. */
  path: string;
  image?: string;
}

/** <head> tags every page sets: title, description, canonical, Open Graph. */
const PageMeta: FC<PageMetaProps> = ({ title, description, path, image }) => {
  const fullTitle = title === profile.name ? title : `${title} | ${profile.name}`;
  const url = `${SITE}${path}`;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {image && <meta property="og:image" content={`${SITE}${image}`} />}
    </Head>
  );
};

export default PageMeta;
