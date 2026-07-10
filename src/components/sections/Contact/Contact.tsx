import Container from "../../layout/Container";
import Section from "../../layout/Section";
import ContactCard from "./ContactCard";
import { contactData } from "../../../data/contact";

function Contact() {
  return (
    <Section className="bg-gray-50 py-20">
      <Container>

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-[#0B3C6D]">
            Contact Us
          </span>

          <h2 className="mt-6 text-4xl font-bold text-[#0B3C6D]">
            Get In Touch With RK Enterprises
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Have questions about our products or services? Reach out to us.
            We're always happy to help you with the right building materials
            and hardware solutions.
          </p>

        </div>

        {/* Contact Cards */}
        <div className="grid gap-8 md:grid-cols-2">

          <ContactCard
            type="phone"
            value={contactData.phone}
          />

          <ContactCard
            type="email"
            value={contactData.email}
          />

          <ContactCard
            type="address"
            value={contactData.address}
          />

          <ContactCard
            type="timing"
            value={contactData.timing}
          />

        </div>

        {/* WhatsApp Button */}
        <div className="mt-12 text-center">

          <button className="rounded-xl bg-green-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-green-700">
            Chat on WhatsApp
          </button>

        </div>

      </Container>
    </Section>
  );
}

export default Contact;