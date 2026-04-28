import { SeoHelmet } from '../components/SeoHelmet';

export function Services() {
  return (
    <main className="container section">
      <SeoHelmet 
        title="Our Services & Menu"
        description="Explore the menu and services at D'First Taste cafe. Dine-in, takeout, and event catering available."
        canonicalUrl="https://dfirst-taste-cafe.com/services"
      />
      
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 className="text-gradient">Our Services</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>From quick bites to full meals, we offer a range of services starting from ₦1 to ₦10,000 per person.</p>
      </div>
      
      <div className="menu-grid">
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 className="text-gradient">Dine-In</h2>
          <p style={{ color: 'var(--color-text-muted)' }}>Enjoy our comfortable seating, warm ambiance, and friendly atmosphere. Perfect for dates, family dinners, and meetups.</p>
        </div>
        
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 className="text-gradient">Takeaway</h2>
          <p style={{ color: 'var(--color-text-muted)' }}>Grab your food on the go. Call our hotline at <strong>0903 688 8326</strong> to place an order ahead of time.</p>
        </div>

        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 className="text-gradient">Catering</h2>
          <p style={{ color: 'var(--color-text-muted)' }}>We cater to local events, birthdays, and parties in Uturu. Let us handle the food while you enjoy your event!</p>
        </div>
      </div>
    </main>
  );
}
