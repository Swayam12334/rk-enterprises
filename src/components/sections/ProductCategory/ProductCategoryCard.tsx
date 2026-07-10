import { Link } from "react-router-dom";

type ProductCategoryCardProps = {
  title: string;
  description: string;
};

function ProductCategoryCard({
  title,
  description,
}: ProductCategoryCardProps) {

  const slug = title
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/\s+/g, "-");

  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-[#0B3C6D] hover:shadow-xl">

      {/* Image Placeholder */}
      <div className="mb-6 flex h-52 items-center justify-center rounded-xl bg-gray-100">
        <span className="text-center text-gray-500">
          {title}
          <br />
          Image Coming Soon
        </span>
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-[#0B3C6D]">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-4 text-gray-600 leading-7">
        {description}
      </p>

      {/* Button */}
      <Link
        to={`/products/${slug}`}
        className="mt-6 inline-block rounded-lg bg-[#0B3C6D] px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        View Products
      </Link>

    </div>
  );
}

export default ProductCategoryCard;