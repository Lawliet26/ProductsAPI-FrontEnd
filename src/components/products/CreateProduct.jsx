import React, { useState } from 'react'
import { useProductsContext } from '../../context/ProductsContext';
import { useNavigate } from 'react-router-dom';
import ProductForm from "./ProductForm"

const CreateProduct = () => {

  const {addProduct} = useProductsContext();
  const navigate = useNavigate();

  const handleCreate = async(data) =>{
    await addProduct(data);
    navigate("/products")
  };

  return (
    <div className='max-w-md'>
        <h2 className='text-2xl font-bold mb-4'>Crear Producto</h2>
        
        <ProductForm
          initialData = {null}
          onSubmit = {handleCreate}
          submitLabel = "Crear"
        >
        </ProductForm>
    </div>
  )
}

export default CreateProduct;