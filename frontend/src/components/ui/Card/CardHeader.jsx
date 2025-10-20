export function CardHeader({ children, className = "" }) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}
