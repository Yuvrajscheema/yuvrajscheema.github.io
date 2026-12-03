import '@/scss/globals.css';
import '@/scss/index.scss';
import { MotionConfig } from 'framer-motion';
import type { NextPage } from 'next';
import type { AppProps } from 'next/app';
import { Barlow, Barlow_Condensed, Share_Tech_Mono } from 'next/font/google';
import Head from 'next/head';
import MenuChrome, { type MenuConfig } from '@/components/menu/MenuChrome';

// Display: tall condensed caps for menu headings. Body: Barlow. Labels: mono.
const display = Barlow_Condensed({ subsets: ['latin'], weight: ['500', '600', '700', '800'] });
const body = Barlow({ subsets: ['latin'], weight: ['400', '500', '600'] });
const mono = Share_Tech_Mono({ subsets: ['latin'], weight: '400' });

/** Pages opt into the menu chrome with a static `menu` property. */
export type MenuPage<P = object> = NextPage<P> & { menu?: MenuConfig };

export default function App({ Component, pageProps }: AppProps) {
  const { menu } = Component as MenuPage;
  const page = <Component {...pageProps} />;

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <style jsx global>{`
        :root {
          --font-display: ${display.style.fontFamily};
          --font-body: ${body.style.fontFamily};
          --font-mono: ${mono.style.fontFamily};
        }
      `}</style>

      <MotionConfig reducedMotion="user">
        {menu ? <MenuChrome config={menu}>{page}</MenuChrome> : page}
      </MotionConfig>
    </>
  );
}
