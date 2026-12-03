import '@/scss/globals.css';
import '@/scss/index.scss';
import type { NextPage } from 'next';
import type { AppProps } from 'next/app';
import { Chakra_Petch } from 'next/font/google';
import Head from 'next/head';
import MenuChrome, { type MenuConfig } from '@/components/menu/MenuChrome';

// One family for everything: squared, chamfered letters close to the game's menu font.
const chakra = Chakra_Petch({ subsets: ['latin'], weight: ['500', '600', '700'] });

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
          --font: ${chakra.style.fontFamily};
        }
      `}</style>

      {menu ? <MenuChrome config={menu}>{page}</MenuChrome> : page}
    </>
  );
}
