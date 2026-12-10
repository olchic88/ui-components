import TestimonialCardHTML from "../marketing/TestimonialCard/TestimonialCardHTML";
import TestimonialCardReact from "../marketing/TestimonialCard/TestimonialCardReact";
import TestimonialCardTailwind from "../marketing/TestimonialCard/TestimonialCardTailwind";
import profileThumbnail from "../marketing/TestimonialCard/profile-thumbnail.webp";

const testimonial = {
  img: profileThumbnail,
  name: "Sarah Dole",
  username: "sarahdole",
  text: "I've been searching for high-quality abstract images for my design projects, and I'm thrilled to have found this platform. The variety and depth of creativity are astounding!",
};

export default function TestimonialCardShowcase() {
  return (
    <section className="showcase">
      <h2 className="showcase-title">Testimonial Card</h2>
      <h3 className="showcase-subtitle">HTML + CSS</h3>
      <div className="showcase-center">
        <TestimonialCardHTML />
      </div>

      <h3 className="showcase-subtitle">React + CSS</h3>
      <div className="showcase-center">
        <TestimonialCardReact {...testimonial} />
      </div>

      <h3 className="showcase-subtitle">React + Tailwind CSS</h3>
      <div className="showcase-center">
        <TestimonialCardTailwind {...testimonial} />
      </div>
    </section>
  );
}
