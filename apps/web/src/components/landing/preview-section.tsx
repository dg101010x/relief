import { SectionHeading } from "./section-heading";
import { ProductPreview } from "./product-preview";

export function PreviewSection() {
  return (
    <section id="preview" aria-labelledby="preview-title" className="scroll-mt-6">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <SectionHeading
          id="preview-title"
          eyebrow="Product preview"
          title="One household, three moments."
          intro="This is the same synthetic data the live demo runs on. Step through a normal month, a paycheck shock, and the fix Relief prepares, then open any of them in the app."
        />
        <ProductPreview />
      </div>
    </section>
  );
}
