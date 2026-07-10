import {
  Trophy,
  ShieldCheck,
  Building2,
  Users,
} from "lucide-react";

type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
};

function FeatureCard({
  icon,
  title,
  description,
}: FeatureCardProps) {

  const renderIcon = () => {
    switch (icon) {
      case "trophy":
        return <Trophy size={32} />;

      case "shield":
        return <ShieldCheck size={32} />;

      case "building":
        return <Building2 size={32} />;

      case "users":
        return <Users size={32} />;

      default:
        return <Trophy size={32} />;
    }
  };

  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-[#0B3C6D] hover:shadow-2xl">

      {/* Icon */}
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-[#0B3C6D] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0B3C6D] group-hover:text-white">
        {renderIcon()}
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-[#0B3C6D]">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-4 leading-7 text-gray-600">
        {description}
      </p>

    </div>
  );
}

export default FeatureCard;