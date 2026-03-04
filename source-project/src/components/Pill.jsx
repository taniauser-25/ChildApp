export default function Pill({ safe, children }) {
  const className = safe ? 'pill pill-safe' : 'pill pill-sensitive'
  return <span className={className}>{children}</span>
}
