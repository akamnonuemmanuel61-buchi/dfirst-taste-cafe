import { SeoHelmet } from '../components/SeoHelmet';
import { useParams } from 'react-router-dom';

export function BlogPost() {
  const { id } = useParams();

  // In a real app, you would fetch data based on the ID.
  const isPost1 = id === 'post-1';

  return (
    <main>
      <SeoHelmet 
        title={isPost1 ? "Why Uturu Loves Our Fried Rice" : "Blog Post"}
        description={isPost1 ? "Discover the secret behind our famous fried rice in Uturu." : "Read our latest blog post."}
        canonicalUrl={`https://dfirst-taste-cafe.com/blog/${id}`}
      />
      
      {isPost1 && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Why Uturu Loves Our Fried Rice",
            "image": [
              "https://dfirst-taste-cafe.com/images/rice.jpg"
            ],
            "datePublished": "2023-10-01T08:00:00+08:00",
            "dateModified": "2023-10-01T09:20:00+08:00",
            "author": [{
              "@type": "Organization",
              "name": "D'First Taste cafe",
              "url": "https://dfirst-taste-cafe.com"
            }]
          })}
        </script>
      )}

      <h1>{isPost1 ? "Why Uturu Loves Our Fried Rice" : "Blog Post Not Found"}</h1>
      {isPost1 ? (
        <>
          <p>It's no secret that our fried rice is the talk of the town. With carefully selected spices and fresh ingredients from the daily market, we ensure every bite is perfect.</p>
        </>
      ) : (
        <p>Sorry, the post you are looking for does not exist.</p>
      )}
    </main>
  );
}
