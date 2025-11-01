export default function ProjectCard({ title, tags, description }: { title: string; tags: string[]; description: string }) {
  return (
    <article className="card">
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      <p style={{ color: 'var(--muted)' }}>{description}</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
        {tags.map((t) => (
          <span key={t} style={{
            padding: '6px 10px',
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.08)',
            background: 'rgba(255,255,255,0.04)',
            fontSize: 12,
            color: 'var(--muted)'
          }}>{t}</span>
        ))}
      </div>
    </article>
  );
}
