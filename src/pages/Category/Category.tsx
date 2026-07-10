import { Link, useParams } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import { categoryProducts } from "../../data/categoryProducts";

function Category() {
  const { category } = useParams();

  const products =
    categoryProducts[category as keyof typeof categoryProducts] || [];

  return (
    <PageLayout>
      <section className="mx-auto max-w-7xl px-6 py-20">

        <h1 className="mb-4 text-5xl font-bold capitalize text-[#0B3C6D]">
          {category?.replace("-", " ")}
        </h1>

        <p className="mb-12 text-lg text-gray-600">
          Available Products
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {products.map((product) => (
            <div
              key={product.slug}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow transition hover:shadow-lg"
            >
              {/* Image Placeholder */}
              <div className="mb-5 flex h-40 items-center justify-center rounded-lg bg-gray-100">
                <span className="text-center text-gray-500">
                  {product.name}
                  <br />
                  Image Coming Soon
                </span>
              </div>

              <h2 className="text-xl font-semibold text-[#0B3C6D]">
                {product.name}
              </h2>

              <Link
                to={`/products/${category}/${product.slug}`}
                className="mt-6 inline-block rounded-lg bg-[#0B3C6D] px-5 py-2 text-white transition hover:bg-blue-700"
              >
                View Details
              </Link>
            </div>
          ))}

        </div>

      </section>
    </PageLayout>
  );
}

export default Category;