import Container from "../../layout/Container";
import Section from "../../layout/Section";
import BrandCard from "./BrandCard";
import { brands } from "../../../data/brands";

function Brands() {
  return (
    <Section className="bg-gray-50 py-20">
      <Container>
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-[#0B3C6D]">
            Featured Brands
          </span>

          <h2 className="mt-6 text-4xl font-bold text-[#0B3C6D]">
            We Deal With Trusted Brands
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            RK Enterprises supplies products from India's most trusted brands,
            ensuring quality, durability and customer satisfaction.
          </p>

        </div>

        {/* Brands Grid */}
        <div className="grid gap-8 grid-cols-2 md:grid-cols-4">

          {brands.map((brand) => (
            <BrandCard
              key={brand.id}
              name={brand.name}
            />
          ))}

        </div>

      </Container>
    </Section>
  );
}

export default Brands;