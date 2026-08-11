/**
 * Center column with Daniel-style side borders and outer page gutters.
 */
export default function SiteColumn({ children, className = '' }) {
  return <div className={`site-column ${className}`.trim()}>{children}</div>
}
