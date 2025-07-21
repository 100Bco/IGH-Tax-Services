import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export default function Accessibility() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <section className="bg-igh-navy text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-white tracking-wide">
              ACCESSIBILITY STATEMENT
            </h1>
            <p className="font-body text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white">
              Committed to digital accessibility for all
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="font-body text-lg text-igh-navy mb-8">
              We are committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying relevant accessibility standards.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">ACCESSIBILITY FEATURES</h2>
            <p className="font-body text-igh-navy mb-4">
              We aim to:
            </p>
            <ul className="font-body text-igh-navy mb-8 space-y-2">
              <li>• Use semantic HTML and ARIA landmarks</li>
              <li>• Provide sufficient contrast and scalable fonts</li>
              <li>• Make the site navigable by keyboard</li>
              <li>• Ensure images have alt text</li>
              <li>• Use descriptive links and headings</li>
            </ul>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">ONGOING EFFORTS</h2>
            <p className="font-body text-igh-navy mb-8">
              We follow WCAG 2.1 AA guidelines as a goal for accessibility compliance and conduct periodic audits and updates.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">NEED ASSISTANCE?</h2>
            <p className="font-body text-igh-navy mb-6">
              If you encounter any accessibility barriers or need help navigating our site, please contact us via this website.
            </p>
            <p className="font-body text-igh-navy mb-8">
              We welcome your feedback and strive to respond within 2 business days.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}