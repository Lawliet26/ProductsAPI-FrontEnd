import { NavLink } from "react-router-dom";

const Sidebar = () => {

    const linkClass = "hover:text-blue-400 transition-colors";

    return(
        <aside className="w-64 bg-slate-800 text-white p-4">
            <h1 className="text-xl font-bold mb-6">Gestión Productos</h1>

            <nav className="flex flex-col gap-3">
                <NavLink to="/products/create" className={linkClass}>
                    Crear Producto
                </NavLink>
                <NavLink to="/products" className={linkClass}>
                    Ver Productos
                </NavLink>
            </nav>
        </aside>
    );
};

export default Sidebar;