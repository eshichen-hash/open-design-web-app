export default function Skeleton({ lines = 5 }) {
  const widths = ['100%', '90%', '75%', '85%', '60%']
  return (
    <div className="skeleton-container">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton skeleton-line"
          style={{ width: widths[i % widths.length] }}
        />
      ))}
    </div>
  )
}
