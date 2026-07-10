import { NavLink } from "react-router-dom";
import { navigation } from "../../constants/navigation";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-bold text-blue-700"
        >
          RK Enterprises
        </NavLink>

        {/* Navigation */}
        <nav className="hidden gap-8 md:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-blue-700 border-b-2 border-blue-700 pb-1"
                  : "text-slate-700 transition hover:text-blue-700"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Call Button */}
        <button className="rounded-lg bg-blue-700 px-5 py-2 text-white transition hover:bg-blue-800">
          Call Now
        </button>

      </div>
    </header>
  );
}

export default Navbar;