import { Phone, Mail, MapPin, Clock } from "lucide-react";

type ContactCardProps = {
  type: string;
  value: string;
};

function ContactCard({ type, value }: ContactCardProps) {
  const renderIcon = () => {
    switch (type) {
      case "phone":
        return <Phone size={28} />;

      case "email":
        return <Mail size={28} />;

      case "address":
        return <MapPin size={28} />;

      case "timing":
        return <Clock size={28} />;

      default:
        return <Phone size={28} />;
    }
  };

  return (
    <div className="group flex items-start gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-[#0B3C6D] hover:shadow-xl">

      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-[#0B3C6D] transition-all duration-300 group-hover:bg-[#0B3C6D] group-hover:text-white">
        {renderIcon()}
      </div>

      <div>
        <h3 className="text-lg font-semibold capitalize text-[#0B3C6D]">
          {type}
        </h3>

        <p className="mt-2 text-gray-600">
          {value}
        </p>
      </div>

    </div>
  );
}

export default ContactCard;