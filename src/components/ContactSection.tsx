import ContactForm from "./ContactForm";
import Section from "./Section";

export default function ContactSection() {
  return (
    <Section
      id="contact"
      title="Contact us"
      subtitle="Let us know what we can help you with. We will send you a non-binding offer within 24 hours."
    >
      <div className="narrow"><ContactForm /></div>
    </Section>
  );
}
