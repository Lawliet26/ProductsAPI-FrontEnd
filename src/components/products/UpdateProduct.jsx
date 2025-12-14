import { useNavigate, useParams } from "react-router-dom";
import { useProductsContext } from "../../context/ProductsContext";
import ProductForm from "./ProductForm"

const UpdateProduct = () => {

    const {id} = useParams();
    const navigate = useNavigate();
    const {products, editProduct} = useProductsContext();

    const product = products.find(
        (p)=> p.id === Number(id)
    )

    if(!product){
        return <p>Producto no encontrado</p>
    }

    const handleUpdate = async (data) => {
        await editProduct(product.id, data);
        navigate("/products");
    }

    return(
        <div className="max-w-md">
            <h2 className=" text-2xl font-bold mb-4">
                Editar Producto
            </h2>

            <ProductForm
                initialData={product}
                onSubmit={handleUpdate}
                submitLabel="Actualizar"
            >
            </ProductForm>
        </div>
    )
}

export default UpdateProduct;