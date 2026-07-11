import { Link } from "react-router-dom";

type ProductCardProps = {
  title: string;
  description: string;
  slug: string;
};

function ProductCard({
  title,
  description,
  slug,
}: ProductCardProps) {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

      {/* Placeholder Image */}
      <div className="mb-5 flex h-44 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-200">
        <span className="text-lg font-semibold text-[#0B3C6D]">
          Image Coming Soon
        </span>
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-[#0B3C6D]">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-gray-600 leading-7">
        {description}
      </p>

      {/* Button */}
      <Link
        to={`/products/${slug}`}
        className="mt-6 inline-block rounded-lg bg-[#0B3C6D] px-5 py-3 font-semibold text-white transition hover:bg-[#155A9C]"
      >
        View Products →
      </Link>

    </div>
  );
}

export default ProductCard;