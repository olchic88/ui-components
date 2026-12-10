import TestimonialsSectionHTML from "../marketing/TestimonialsSection/TestimonialsSectionHTML";
import TestimonialsSectionReactShowcase from "../marketing/TestimonialsSection/TestimonialsSectionReactShowcase";
import TestimonialsSectionTailwind from "../marketing/TestimonialsSection/TestimonialsSectionTailwind";
import { testimonials } from "../marketing/TestimonialsSection/testimonialsSectionData";

export default function TestimonialsSectionShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">
        Testimonials Section - masonry-like layout (HTML+CSS)
      </h2>
      <TestimonialsSectionHTML />
      <h2 className="section-title">
        Testimonials Section - masonry-like layout (React)
      </h2>
      <TestimonialsSectionReactShowcase />
      <h2 className="section-title">
        Testimonials Section - masonry-like layout (React+Tailwind)
      </h2>
      <TestimonialsSectionTailwind
        testimonials={testimonials}
        fullpage={false}
      />
    </section>
  );
}
