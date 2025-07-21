import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export default function TermsOfUse() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <section className="bg-igh-navy text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-white tracking-wide">
              TERMS OF USE
            </h1>
            <p className="font-body text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white">
              Please read these terms carefully
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="font-body text-lg text-igh-navy mb-8">
              Welcome to our website. By accessing or using our website, you agree to be bound by these Terms of Use.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">1. USE OF THE SITE</h2>
            <p className="font-body text-igh-navy mb-4">
              You may use this website for lawful purposes only. You may not:
            </p>
            <ul className="font-body text-igh-navy mb-8 space-y-2">
              <li>• Violate any applicable laws or regulations</li>
              <li>• Attempt to gain unauthorized access to the site</li>
              <li>• Upload malicious code or spam</li>
              <li>• Reproduce, distribute, or exploit any content without written permission</li>
            </ul>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">2. INTELLECTUAL PROPERTY</h2>
            <p className="font-body text-igh-navy mb-8">
              All content on this site—including text, graphics, logos, and software—is the property of our company and is protected by copyright and other intellectual property laws.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">3. DISCLAIMER</h2>
            <p className="font-body text-igh-navy mb-8">
              This website is provided "as is" and "as available." We do not guarantee the accuracy or completeness of any information on this site. Use of this site is at your own risk.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">4. LIMITATION OF LIABILITY</h2>
            <p className="font-body text-igh-navy mb-8">
              We are not liable for any damages resulting from the use of, or inability to use, this website. This includes indirect, incidental, or consequential damages.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">5. LINKS TO OTHER SITES</h2>
            <p className="font-body text-igh-navy mb-8">
              Our website may contain links to third-party websites. We are not responsible for the content or privacy practices of those sites.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">6. MODIFICATIONS</h2>
            <p className="font-body text-igh-navy mb-8">
              We reserve the right to modify these Terms at any time. Continued use of the site after changes means you accept those changes.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">7. CONTACT</h2>
            <p className="font-body text-igh-navy mb-8">
              For questions about these Terms, contact us via this website.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}