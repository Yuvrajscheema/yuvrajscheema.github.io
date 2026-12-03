import type { GetStaticPaths, GetStaticProps } from 'next';
import CodexScreen from '@/components/menu/CodexScreen';
import PageMeta from '@/components/menu/PageMeta';
import { getCodexEntry, getCodexIndex, getNewSlugs } from '@/lib/codex';
import type { CodexEntry, CodexMeta } from '@/lib/codexTypes';
import type { MenuPage } from '../_app';

interface Props {
  index: CodexMeta[];
  newSlugs: string[];
  entry: CodexEntry;
}

/** One Codex entry: /codex/<slug>/, generated from content/codex/<slug>.md. */
const CodexEntryPage: MenuPage<Props> = ({ index, newSlugs, entry }) => (
  <>
    <PageMeta
      title={entry.title}
      description={entry.summary}
      path={`/codex/${entry.slug}/`}
      image={entry.image}
    />
    <CodexScreen index={index} newSlugs={newSlugs} entry={entry} />
  </>
);

CodexEntryPage.menu = { tab: 'codex', hints: [[['↑', '↓'], 'Browse']] };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getCodexIndex().map((e) => ({ params: { slug: e.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const index = getCodexIndex();
  return {
    props: {
      index,
      newSlugs: getNewSlugs(index),
      entry: getCodexEntry(String(params?.slug)),
    },
  };
};

export default CodexEntryPage;
