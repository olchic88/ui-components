import TestimonialCardHTML from "../marketing/TestimonialCard/TestimonialCardHTML";
import TestimonialCardReact from "../marketing/TestimonialCard/TestimonialCardReact";
import TestimonialCardTailwind from "../marketing/TestimonialCard/TestimonialCardTailwind";
import profileThumbnail from "../marketing/TestimonialCard/profile-thumbnail.webp";


export default function TestimonialCardShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Testimonial Card (HTML+CSS)</h2>
      <div className="showcase-center">
        <TestimonialCardHTML />
      </div>

      <h2 className="section-title">Testimonial Card (React)</h2>
      <div className="showcase-center">
        <TestimonialCardReact
          img={profileThumbnail}
          name="Sarah Dole"
          username="sarahdole"
          text="I've been searching for high-quality abstract images for my design projects, and I'm thrilled to have found this platform. The variety and depth of creativity are astounding!"
        />
      </div>

      <h2 className="section-title">Testimonial Card (React+Tailwind)</h2>
      <div className="showcase-center">
        <TestimonialCardTailwind
          img={profileThumbnail}
          name="Sarah Dole"
          username="sarahdole"
          text="I've been searching for high-quality abstract images for my design projects, and I'm thrilled to have found this platform. The variety and depth of creativity are astounding!"
        />
      </div>
    </section>
  );
}
