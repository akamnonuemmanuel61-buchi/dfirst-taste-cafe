import { SeoHelmet } from '../components/SeoHelmet';
import { Link } from 'react-router-dom';

export function Blog() {
  return (
    <main>
      <SeoHelmet 
        title="Blog & News"
        description="Read the latest news, recipes, and updates from D'First Taste cafe."
        canonicalUrl="https://dfirst-taste-cafe.com/blog"
      />
      <h1>Our Blog</h1>
      <p>Welcome to our blog where we share our love for food.</p>
      
      <ul>
        <li>
          <Link to="/blog/post-1">Why Uturu Loves Our Fried Rice</Link>
        </li>
      </ul>
    </main>
  );
}
