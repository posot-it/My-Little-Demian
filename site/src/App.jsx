import { Navigate, Route, Routes } from 'react-router'
import NotebookLayout from './components/NotebookLayout.jsx'
import Cover from './pages/Cover.jsx'
import StudyHome from './pages/study/StudyHome.jsx'
import StudyLab from './pages/study/StudyLab.jsx'
import StudyAbout from './pages/study/StudyAbout.jsx'
import PersonalAll from './pages/personal/PersonalAll.jsx'
import PersonalGames from './pages/personal/PersonalGames.jsx'
import PersonalBlog from './pages/personal/PersonalBlog.jsx'
import PersonalVlog from './pages/personal/PersonalVlog.jsx'
import { PROFILE } from './data/profile.js'

const STUDY_TABS = [
  { to: '/study', label: 'Home', end: true },
  { to: '/study/lab', label: 'Lab / Projects' },
  { to: '/study/about', label: 'About & CV' },
]

const PERSONAL_TABS = [
  { to: '/personal', label: 'All-in-One', end: true },
  { to: '/personal/games', label: 'Games & Tests' },
  { to: '/personal/blog', label: 'Maker Blog' },
  { to: '/personal/vlog', label: 'Vlog' },
]

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Cover />} />

      <Route
        path="/study"
        element={
          <NotebookLayout
            theme="theme-study"
            metaLeft={`LAB NOTEBOOK // VOL. ${PROFILE.year}`}
            metaRight={`[${PROFILE.name} · Dept. of Chemistry]`}
            tabs={STUDY_TABS}
            footer={`© ${PROFILE.year} ${PROFILE.name} · Built as a Digital Lab Notebook.`}
          />
        }
      >
        <Route index element={<StudyHome />} />
        <Route path="lab" element={<StudyLab />} />
        <Route path="about" element={<StudyAbout />} />
      </Route>

      <Route
        path="/personal"
        element={
          <NotebookLayout
            theme="theme-personal"
            metaLeft="PLAYGROUND NOTEBOOK // VOL. 02"
            metaRight={`[${PROFILE.name} · Maker & Vlogger]`}
            tabs={PERSONAL_TABS}
            footer={`© ${PROFILE.year} ${PROFILE.name} · Personal Playground & Archive.`}
          />
        }
      >
        <Route index element={<PersonalAll />} />
        <Route path="games" element={<PersonalGames />} />
        <Route path="blog" element={<PersonalBlog />} />
        <Route path="vlog" element={<PersonalVlog />} />
      </Route>

      {/* 예전 GitHub Pages 주소로 들어와도 길을 잃지 않게 */}
      <Route path="/study-research/*" element={<Navigate to="/study" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
