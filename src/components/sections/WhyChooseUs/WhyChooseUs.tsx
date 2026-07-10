import Container from "../../layout/Container";
import Section from "../../layout/Section";
import FeatureCard from "./FeatureCard";
import { features } from "../../../data/features";

function WhyChooseUs() {
  return (
    <Section className="bg-white py-20">
      <Container>

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-[#0B3C6D]">
            Why Choose RK Enterprises
          </span>

          <h2 className="mt-6 text-4xl font-bold text-[#0B3C6D]">
            Trusted By Thousands Of Customers
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            We believe in quality, trust and customer satisfaction. For more than
            30 years, RK Enterprises has been delivering genuine products from
            leading brands at competitive prices.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}

        </div>

      </Container>
    </Section>
  );
}

export default WhyChooseUs;