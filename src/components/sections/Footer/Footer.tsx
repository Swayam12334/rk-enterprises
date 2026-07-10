import Container from "../../layout/Container";
import Section from "../../layout/Section";
import { footerData } from "../../../data/footer";
import { Phone, Mail, MapPin } from "lucide-react";

function Footer() {
  return (
    <Section className="bg-[#0B3C6D] py-16 text-white">
      <Container>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div>
            <h2 className="text-2xl font-bold">
              {footerData.company}
            </h2>

            <p className="mt-4 text-blue-100">
              {footerData.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xl font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {footerData.quickLinks.map((link) => (
                <li
                  key={link}
                  className="cursor-pointer text-blue-100 transition hover:text-white"
                >
                  {link}
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-4 text-xl font-semibold">
              Products
            </h3>

            <ul className="space-y-3">
              {footerData.productCategories.map((product) => (
                <li
                  key={product}
                  className="text-blue-100"
                >
                  {product}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xl font-semibold">
              Contact
            </h3>

            <div className="space-y-4">

              <div className="flex items-start gap-3">
                <Phone size={18} />
                <span>+91 XXXXX XXXXX</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={18} />
                <span>info@rkenterprises.com</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} />
                <span>Nandganj, Ghazipur, Uttar Pradesh</span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="mt-12 border-t border-blue-500 pt-6 text-center text-blue-200">
          {footerData.copyright}
        </div>

      </Container>
    </Section>
  );
}

export default Footer;