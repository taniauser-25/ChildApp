import { Link } from 'react-router-dom'

export default function RouteButton({ to, children, variant = 'primary' }) {
  const className = variant === 'secondary' ? 'secondary-button' : 'primary-button'
  return (
    <Link className={className} to={to}>
      {children}
    </Link>
  )
}
