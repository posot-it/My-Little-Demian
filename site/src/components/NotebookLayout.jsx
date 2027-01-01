import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'

// 연구 공책과 개인 작업실이 같이 쓰는 틀: 위쪽 인덱스 탭 + 본문 + 꼬리말
export default function NotebookLayout({ theme, metaLeft, metaRight, tabs, footer }) {
  const { pathname } = useLocation()

  // 탭을 옮기면 맨 위로
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return (
    <div className={`page ${theme}`}>
      <div className="container">
        <header className="notebook-header">
          <div className="notebook-meta">
            <span>{metaLeft}</span>
            <span>{metaRight}</span>
          </div>
          <nav className="nav-tabs" aria-label="공책 메뉴">
            {tabs.map((tab) => (
              <NavLink key={tab.to} to={tab.to} end={tab.end} className="tab-btn">
                {tab.label}
              </NavLink>
            ))}
            <Link to="/" className="tab-btn cover-link">
              ← 표지로
            </Link>
          </nav>
        </header>

        <div className="view" key={pathname}>
          <Outlet />
        </div>

        <footer className="page-footer">{footer}</footer>
      </div>
    </div>
  )
}
