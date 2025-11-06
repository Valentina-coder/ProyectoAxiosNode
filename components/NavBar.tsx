import { NavLink } from "react-router";

export default function Navbar() {
  const baseClass =
    "px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200";
  const activeClass =
    "bg-blue-600 text-white shadow-md hover:bg-blue-700";
  const inactiveClass =
    "text-gray-700 hover:bg-blue-100 hover:text-blue-800";

  return (
    <nav className="bg-white border-b shadow-sm fixed top-0 w-full z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        <h1 className="text-xl font-semibold text-blue-700">Mi Proyecto</h1>
        <div className="flex space-x-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/agregar"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            Agregar
          </NavLink>
          <NavLink
            to="/actualizar"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            Actualizar
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
