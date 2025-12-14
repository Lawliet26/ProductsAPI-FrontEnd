import api from "./api"

export const getProducts = () =>{
    return api.get("/productos/");
};

export const createProduct = (data) =>{
    return api.post("/productos/", data);
};

export const updateProduct = (id,data) =>{
    return api.patch(`/productos/${id}/`, data);
};

export const deleteProduct = (id) =>{
    return api.delete(`/productos/${id}/`);
};