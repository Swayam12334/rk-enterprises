import PageLayout from "../../components/layout/PageLayout";
import ProductCategoryCard from "../../components/sections/ProductCategory/ProductCategoryCard";
import { productCategories } from "../../data/productPage";

function Products() {
  return (
    <PageLayout>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-16 text-center">
          <h1 className="text-5xl font-bold text-[#0B3C6D]">
            Our Products
          </h1>

          <p className="mt-5 text-lg text-gray-600">
            Explore our wide range of construction materials,
            sanitaryware, plumbing solutions and hardware products.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((category) => (
            <ProductCategoryCard
              key={category.id}
              title={category.title}
              description={category.description}
              slug={category.slug}
            />
          ))}
        </div>
      </section>
    </PageLayout>
  );
}

export default Products;