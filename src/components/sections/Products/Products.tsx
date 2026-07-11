import Container from "../../layout/Container";
import Section from "../../layout/Section";
import ProductCard from "./ProductCard";
import { products } from "../../../data/products";

function Products() {
  return (
    <Section className="bg-gray-50 py-20">
      <Container>

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-[#0B3C6D]">
            Our Products
          </span>

          <h2 className="mt-6 text-4xl font-bold text-[#0B3C6D]">
            Premium Hardware & Building Materials
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            We offer a wide range of high-quality construction materials,
            plumbing products, paints, sanitaryware, tiles, bathroom fittings
            and hardware solutions for homes, offices and commercial projects.
          </p>

        </div>

        {/* Products Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              description={product.description}
              slug={product.slug}
            />
          ))}

        </div>

      </Container>
    </Section>
  );
}

export default Products;