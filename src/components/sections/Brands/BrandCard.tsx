type BrandCardProps = {
  name: string;
};

function BrandCard({ name }: BrandCardProps) {
  return (
    <div className="group flex h-40 items-center justify-center rounded-2xl border border-gray-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-[#0B3C6D] hover:shadow-xl">

      <div className="text-center">

        {/* Logo Placeholder */}
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-[#0B3C6D] transition-all duration-300 group-hover:bg-[#0B3C6D] group-hover:text-white">
          {name.charAt(0)}
        </div>

        <h3 className="text-lg font-semibold text-[#0B3C6D]">
          {name}
        </h3>

      </div>

    </div>
  );
}

export default BrandCard;