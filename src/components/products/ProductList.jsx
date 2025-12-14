import { useProductsContext } from "../../context/ProductsContext";
import { Link } from "react-router-dom";

const ProductList = () => {

    const {products, loading, error, removeProduct} = useProductsContext();

    if (loading) return <p>Cargando...</p>
    if (error) return <p>Error al cargar productos</p>

    const handleDelete = async(id) =>{
        const confirmed = window.confirm(
            "¿Estás seguro de eliminar este producto?"
        )

        if (!confirmed) return;

        await removeProduct(id);
    }

    return(
        <div className="max-w-6xl mx-auto">
            <h2 className=" text-3xl font-bold mb-6 text-gray-800">Productos</h2>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className=" w-full text-left border-collapse">
                        <thead className="bg-linear-to-b from-blue-600 to-blue-700 text-white">
                            <tr className="border-b">
                                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Nombre</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider ">Precio</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider ">Stock</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider ">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {products.length === 0? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                                        No hay productos disponibles
                                    </td>
                                </tr>
                            ):(
                                products.map((product)=>(
                                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-gray-800 font-medium">{product.nombre}</td>
                                        <td className="px-6 py-4 text-gray-700">
                                            <span className="text-green-600 font-semibold">${Number(product.precio).toFixed(2)}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                                product.stock > 50
                                                ? 'bg-green-100 text-green-800'
                                                : product.stock > 20 
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : 'bg-red-100 text-red-800'
                                            }`}>{product.stock}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center gap-3">
                                                <Link to={`/products/${product.id}/edit`} className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors shadow-sm">
                                                    Editar
                                                </Link>
                                                <button onClick={() => handleDelete(product.id)} className="inline-flex items-center px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 transition-colors shadow-sm">
                                                    Eliminar
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default ProductList;