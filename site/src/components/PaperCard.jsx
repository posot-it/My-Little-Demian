export default function PaperCard({ tape = false, children }) {
  return <section className={tape ? 'paper-card tape' : 'paper-card'}>{children}</section>
}

export function SectionHeader({ title, aside }) {
  return (
    <div className="section-header">
      <h2 className="section-title">{title}</h2>
      {typeof aside === 'string' ? <span className="section-badge">{aside}</span> : aside}
    </div>
  )
}
