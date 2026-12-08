import { productChapter } from "@/lib/content";
import { ProjectCarousel } from "@/components/ProjectCarousel";

// A product built and shipped end to end, kept apart from the employer chapters in Work.
export function Products() {
  return (
    <section id="products" className="scroll-mt-28 py-12 md:py-16">
      <ProjectCarousel chapter={productChapter} />
    </section>
  );
}
