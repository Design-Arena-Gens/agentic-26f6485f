export default function Footer() {
  return (
    <footer>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>? {new Date().getFullYear()} Your Name</span>
        <a href="#top" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Back to top</a>
      </div>
    </footer>
  );
}
