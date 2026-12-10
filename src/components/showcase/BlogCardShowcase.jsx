import BlogCardHTML from "../marketing/BlogCard/BlogCardHTML";
import BlogCardReact from "../marketing/BlogCard/BlogCardReact";
import BlogCardTailwind from "../marketing/BlogCard/BlogCardTailwind";
import blogCard1 from "../marketing/BlogCard/blog-card-1.webp";

const blogCardProps = {
  src: blogCard1,
  alt: "Beautifully designed living room with modern decor",
  width: 640,
  height: 640,
  badge: "Interior",
  title: "Top 5 Living Room Inspirations",
  text: "Curated vibrants colors for your living, make it pop & calm in the same time.",
};

export default function BlogCardShowcase() {
  return (
    <section className="showcase">
      <h2 className="showcase-title">Blog Card</h2>
      <h3 className="showcase-subtitle">HTML + CSS</h3>
      <div className="showcase-center">
        <BlogCardHTML />
      </div>

      <h3 className="showcase-subtitle">React + CSS</h3>
      <div className="showcase-center">
        <BlogCardReact {...blogCardProps} />
      </div>

      <h3 className="showcase-subtitle">React + Tailwind CSS</h3>
      <div className="showcase-center">
        <BlogCardTailwind {...blogCardProps} />
      </div>
    </section>
  );
}
