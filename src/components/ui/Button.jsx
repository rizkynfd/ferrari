import './Button.css'

/**
 * variant: 'primary' | 'outline' | 'text'
 * size: 'md' (default) | 'sm'
 */
export default function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  return (
    <button
      className={`btn btn--${variant} btn--${size} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
