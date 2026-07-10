import PageLayout from "../../components/layout/PageLayout";
import ProductCategoryCard from "../../components/sections/ProductCategory/ProductCategoryCard";
import { productCategories } from "../../data/productPage";

function Products() {
  return (
    <PageLayout>
      <section className="bg-gray-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          {/* Heading */}
          <div className="mx-auto mb-16 max-w-3xl text-center">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-[#0B3C6D]">
              Our Products
            </span>

            <h1 className="mt-6 text-5xl font-bold text-[#0B3C6D]">
              Building Materials For Every Project
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              Explore our premium range of building materials and hardware
              products available at RK Enterprises.
            </p>

          </div>

          {/* Cards */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {productCategories.map((product) => (
              <ProductCategoryCard
                key={product.id}
                title={product.title}
                description={product.description}
              />
            ))}

          </div>

        </div>

      </section>
    </PageLayout>
  );
}

export default Products;