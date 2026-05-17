import { Link } from 'react-router-dom'
import '../ui/Button.css'

/**
 * Ferrari's signature "DISCOVER ▸" link with circular arrow icon.
 * Used consistently across all editorial sections.
 */
export default function DiscoverLink({ to, children = 'Discover', className = '' }) {
  return (
    <Link to={to} className={`discover-link ${className}`}>
      <span>{children}</span>
      <span className="discover-link__circle" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M3 8h10M9 4l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  )
}
