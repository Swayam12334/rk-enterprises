import { useParams } from "react-router-dom";
import PageLayout from "../../components/layout/PageLayout";
import { business } from "../../data/business";

function ProductDetails() {
  const { product } = useParams();

  const productName = product?.replace(/-/g, " ") || "Product";

  const whatsappMessage = `Hello ${business.name}, I am interested in ${productName}. Please share more details.`;

  return (
    <PageLayout>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2">

          {/* Image */}
          <div className="flex h-[450px] items-center justify-center rounded-2xl bg-gray-100">
            <p className="text-center text-gray-500">
              Product Image
              <br />
              Coming Soon
            </p>
          </div>

          {/* Details */}
          <div>

            <h1 className="text-5xl font-bold text-[#0B3C6D] capitalize">
              {productName}
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              High quality product available at RK Enterprises.
            </p>

            <ul className="mt-8 space-y-3 text-gray-700">
              <li>✔ Premium Quality</li>
              <li>✔ Trusted Brand</li>
              <li>✔ Competitive Pricing</li>
              <li>✔ Bulk Orders Available</li>
            </ul>

            <div className="mt-10 flex flex-wrap gap-4">

              {/* Call Button */}
              <a
                href={`tel:${business.phone}`}
                className="rounded-lg bg-[#0B3C6D] px-6 py-3 text-white transition hover:bg-blue-700"
              >
                Call Now
              </a>

              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
                  whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[#0B3C6D] px-6 py-3 text-[#0B3C6D] transition hover:bg-[#0B3C6D] hover:text-white"
              >
                WhatsApp Enquiry
              </a>

            </div>

          </div>

        </div>
      </section>
    </PageLayout>
  );
}

export default ProductDetails;