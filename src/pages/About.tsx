import { SeoHelmet } from '../components/SeoHelmet';

export function About() {
  return (
    <main className="container section">
      <SeoHelmet 
        title="About Us"
        description="Learn more about D'First Taste cafe, our history, and our passion for great food in Uturu, Abia."
        canonicalUrl="https://dfirst-taste-cafe.com/about"
      />
      <div className="glass-card" style={{ padding: '3rem' }}>
        <h1 className="text-gradient">About D'First Taste cafe</h1>
        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '2rem' }}>We are a highly-rated restaurant located beside the daily market in Uturu. With a 4.8 star rating on Google, our mission is to provide excellent food and a wonderful dining experience to locals and visitors alike.</p>
        
        <h2 className="text-gradient">Our Values</h2>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <li style={{ background: 'var(--color-bg-card)', padding: '1rem', borderRadius: '8px' }}>🌟 Quality Ingredients sourced from local markets</li>
          <li style={{ background: 'var(--color-bg-card)', padding: '1rem', borderRadius: '8px' }}>💖 Exceptional Customer Service that feels like family</li>
          <li style={{ background: 'var(--color-bg-card)', padding: '1rem', borderRadius: '8px' }}>🤝 Community Focus, bringing people together over food</li>
        </ul>
      </div>
    </main>
  );
}
