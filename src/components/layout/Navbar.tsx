import { navigation } from "../../constants/navigation";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <h2 className="text-2xl font-bold text-blue-700">
          RK Enterprises
        </h2>

        <nav className="hidden md:flex gap-8">
          {navigation.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className="text-slate-700 hover:text-blue-700 transition"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition">
          Call Now
        </button>

      </div>
    </header>
  );
}

export default Navbar;