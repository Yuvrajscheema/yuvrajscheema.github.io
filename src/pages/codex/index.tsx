import type { GetStaticProps } from 'next';
import CodexScreen from '@/components/menu/CodexScreen';
import PageMeta from '@/components/menu/PageMeta';
import { getCodexIndex, getNewSlugs } from '@/lib/codex';
import type { CodexMeta } from '@/lib/codexTypes';
import type { MenuPage } from '../_app';

interface Props {
  index: CodexMeta[];
  newSlugs: string[];
}

const CodexHome: MenuPage<Props> = ({ index, newSlugs }) => (
  <>
    <PageMeta
      title="Codex"
      description="Build logs, debugging stories, and field notes by Yuvraj Cheema on embedded systems, firmware, and robotics."
      path="/codex/"
    />
    <CodexScreen index={index} newSlugs={newSlugs} />
  </>
);

CodexHome.menu = {
  tab: 'codex',
  hints: [
    [['↑', '↓'], 'Browse'],
    [['Enter'], 'Read'],
  ],
};

export const getStaticProps: GetStaticProps<Props> = async () => {
  const index = getCodexIndex();
  return { props: { index, newSlugs: getNewSlugs(index) } };
};

export default CodexHome;
