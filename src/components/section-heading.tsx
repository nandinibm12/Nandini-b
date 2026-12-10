export function SectionHeading({ eyebrow, title, index }: { eyebrow: string; title: string; index: string }) {
  return <div className="section-heading"><span className="section-index">{index} /</span><div>
    <p className="eyebrow">{eyebrow}</p><h2>{title}</h2>
  </div></div>;
}