import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <section className="bg-igh-navy text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-white tracking-wide">
              PRIVACY POLICY
            </h1>
            <p className="font-body text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white">
              Your privacy is important to us
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="font-body text-lg text-igh-navy mb-8">
              We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, including any other media form or mobile application related or connected thereto.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">INFORMATION WE COLLECT</h2>
            <p className="font-body text-igh-navy mb-4">
              We may collect personal information that you voluntarily provide to us, including:
            </p>
            <ul className="font-body text-igh-navy mb-6 space-y-2">
              <li>• Name</li>
              <li>• Email address</li>
              <li>• Phone number</li>
              <li>• Mailing address</li>
              <li>• Business details</li>
              <li>• Any other information you submit via contact forms or appointment scheduling</li>
            </ul>

            <p className="font-body text-igh-navy mb-4">
              We also collect non-personal information such as:
            </p>
            <ul className="font-body text-igh-navy mb-8 space-y-2">
              <li>• Browser type</li>
              <li>• Device type</li>
              <li>• IP address</li>
              <li>• Pages visited and time spent</li>
            </ul>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">HOW WE USE YOUR INFORMATION</h2>
            <p className="font-body text-igh-navy mb-4">
              We use your information to:
            </p>
            <ul className="font-body text-igh-navy mb-8 space-y-2">
              <li>• Respond to inquiries</li>
              <li>• Provide services and consultations</li>
              <li>• Improve website functionality</li>
              <li>• Send updates or promotional content (if opted in)</li>
              <li>• Comply with legal obligations</li>
            </ul>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">SHARING YOUR INFORMATION</h2>
            <p className="font-body text-igh-navy mb-8">
              We do not sell, rent, or trade your information. We may share data with trusted partners (e.g., service providers) to perform functions on our behalf, or when legally required.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">YOUR CHOICES</h2>
            <p className="font-body text-igh-navy mb-4">
              You may:
            </p>
            <ul className="font-body text-igh-navy mb-6 space-y-2">
              <li>• Opt out of marketing emails</li>
              <li>• Request to access, update, or delete your data</li>
            </ul>
            <p className="font-body text-igh-navy mb-8">
              To do so, contact us via this website.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">COOKIES</h2>
            <p className="font-body text-igh-navy mb-8">
              We may use cookies and similar technologies to enhance your experience. You can adjust your browser settings to refuse cookies.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">SECURITY</h2>
            <p className="font-body text-igh-navy mb-8">
              We take appropriate security measures to protect your information. However, no method of transmission over the Internet is 100% secure.
            </p>

            <h2 className="font-subheading text-2xl font-bold text-igh-deep-blue mb-4 tracking-wide">UPDATES</h2>
            <p className="font-body text-igh-navy mb-8">
              We may update this Privacy Policy periodically. Changes will be posted here with an updated effective date.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}