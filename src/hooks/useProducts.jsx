import { useEffect, useState } from "react";
import {
    getProducts, createProduct, updateProduct, deleteProduct
} from "../services/products.service"

const useProducts = () =>{
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);


    const fetchProducts = async () => {
        setLoading(true);

        try {
            const response = await getProducts();
            setProducts(response.data);
        } catch (error) {
            setError(error);
        } finally {
            setLoading(false);
        }
    };

    const addProduct = async (productData) =>{
        const response = await createProduct(productData)
        setProducts((prev)=>[...prev, response.data])
    };

    const editProduct = async (id , productData) => {
        const response = await updateProduct(id, productData)
        setProducts((prev) => 
            prev.map((p) => (p.id === id ? response.data : p))
        );
    };

    const removeProduct = async(id) =>{
        await deleteProduct(id)
        setProducts((prev)=> prev.filter((p)=>(p.id !== id)))
    }

    useEffect(() => {
      fetchProducts();
    }, [])
    
    return{
        products,
        loading,
        error,
        fetchProducts,
        addProduct,
        editProduct,
        removeProduct,
    };
};

export default useProducts