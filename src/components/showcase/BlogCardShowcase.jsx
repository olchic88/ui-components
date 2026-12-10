import BlogCardHTML from "../marketing/BlogCard/BlogCardHTML";
import BlogCardReact from "../marketing/BlogCard/BlogCardReact";
import BlogCardTailwind from "../marketing/BlogCard/BlogCardTailwind";
import blogCard1 from "../marketing/BlogCard/blog-card-1.jpg";

export default function BlogCardShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Blog Card (HTML+CSS)</h2>
      <BlogCardHTML />

      <h2 className="section-title">Blog Card (React)</h2>
      <BlogCardReact
        src={blogCard1}
        alt="Beautifully designed living room with modern decor"
        width={340}
        height={288}
        badge="Interior"
        title="Top 5 Living Room Inspirations"
        text="Curated vibrants colors for your living, make it pop & calm in the same time."
      />

      <h2 className="section-title">Blog Card (React+Tailwind)</h2>
      <BlogCardTailwind
        src={blogCard1}
        alt="Beautifully designed living room with modern decor"
        width={340}
        height={288}
        badge="Interior"
        title="Top 5 Living Room Inspirations"
        text="Curated vibrants colors for your living, make it pop & calm in the same time."
      />
    </section>
  );
}
