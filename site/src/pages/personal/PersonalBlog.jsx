import PaperCard, { SectionHeader } from '../../components/PaperCard.jsx'
import EntryList from '../../components/EntryList.jsx'
import { POSTS } from '../../data/writing.js'

export default function PersonalBlog() {
  return (
    <PaperCard>
      <SectionHeader title="✍️ Maker Blog Archive" aside="Stories" />
      <EntryList entries={POSTS} pendingLabel="작성 중" />
    </PaperCard>
  )
}
