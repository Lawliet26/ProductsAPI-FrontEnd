import { createContext, useContext } from "react";
import useProducts from "../hooks/useProducts";

const ProductsContext = createContext(null);

export const ProductsProvider=({children}) => {
    const productsData = useProducts();

    return(
        <ProductsContext.Provider
            value={productsData}
        >
            {children}
        </ProductsContext.Provider>
    );
};

export const useProductsContext = () =>{
    const context = useContext(ProductsContext);
    if (!context){
        throw new Error(
            "useProductsContext debe usarse dentro de ProductsProvider"
        );
    }

    return context;
};