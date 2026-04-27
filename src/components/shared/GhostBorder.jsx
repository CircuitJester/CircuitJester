export default function GhostBorder({ children, className = "" }) {
  return (
    <div className={`ghost-border ${className}`}>
      {children}
    </div>
  );
}
