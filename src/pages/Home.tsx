import { SeoHelmet } from '../components/SeoHelmet';
import { Link } from 'react-router-dom';
import './Home.css';

export function Home() {
  return (
    <main>
      <SeoHelmet 
        title="Welcome to D'First Taste cafe"
        description="Experience the best meals at D'First Taste cafe. Rated 4.8 by our lovely customers. Located at Upgate, beside the daily market, Uturu."
        canonicalUrl="https://dfirst-taste-cafe.com/"
      />
      
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          "name": "D'First Taste cafe",
          "image": "https://dfirst-taste-cafe.com/images/hero.png",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Upgate, beside the daily market",
            "addressLocality": "Uturu",
            "postalCode": "441107",
            "addressRegion": "Abia",
            "addressCountry": "NG"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "reviewCount": "5"
          },
          "telephone": "0903 688 8326",
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              "opens": "08:00",
              "closes": "21:30"
            }
          ],
          "priceRange": "₦1–10,000"
        })}
      </script>

      <section className="hero">
        <div className="hero-content">
          <h1 className="text-gradient">Experience the True Taste of Uturu</h1>
          <p>D'First Taste cafe serves mouth-watering meals crafted from fresh, local ingredients.</p>
          <Link to="/services" className="btn">Explore Menu</Link>
        </div>
      </section>

      <section className="section container">
        <div className="story-section">
          <h2 className="text-gradient">Our Story</h2>
          <p>Located in the heart of Uturu, right beside the daily market, we've built a reputation for serving the most delicious meals that feel just like home. With a 4.8-star rating from our incredible community, our commitment is to freshness, rich flavors, and an unforgettable dining experience.</p>
        </div>
      </section>
      
      <section className="section container" style={{ paddingTop: '0' }}>
        <h2 className="text-gradient" style={{ textAlign: 'center' }}>Popular Items</h2>
        <div className="menu-grid">
          
          <article className="glass-card menu-card">
            <img src="/images/fried_rice.png" alt="Delicious Special Fried Rice at D'First Taste cafe" className="menu-card-img" loading="lazy" />
            <div className="menu-card-content">
              <h3>Special Fried Rice</h3>
              <p>Our signature dish, cooked with rich spices, fresh vegetables, and succulent grilled chicken.</p>
              <div className="price">₦ 3,500</div>
            </div>
          </article>
          
          <article className="glass-card menu-card">
            <img src="/images/hero.png" alt="Cafe Special Meal" className="menu-card-img" loading="lazy" />
            <div className="menu-card-content">
              <h3>D'First Signature Combo</h3>
              <p>The ultimate combo featuring our best meats, sides, and a refreshing drink.</p>
              <div className="price">₦ 8,000</div>
            </div>
          </article>

        </div>
      </section>
    </main>
  );
}
