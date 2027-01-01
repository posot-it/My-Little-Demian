import PaperCard, { SectionHeader } from '../../components/PaperCard.jsx'
import VlogGrid from '../../components/VlogGrid.jsx'
import { PROFILE } from '../../data/profile.js'
import { VLOGS } from '../../data/writing.js'

export default function PersonalVlog() {
  return (
    <PaperCard>
      <SectionHeader
        title="🎬 YouTube Vlog"
        aside={
          <a href={PROFILE.youtube} target="_blank" rel="noopener" className="btn btn-play btn-small">
            채널 구독하기 ↗
          </a>
        }
      />
      <VlogGrid vlogs={VLOGS} />
    </PaperCard>
  )
}
