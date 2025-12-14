import { useState } from "react"

const productForm = ({initialData, onSubmit, submitLabel}) =>{
    const [form, setForm] = useState({
        nombre: initialData?.nombre || "",
        precio: initialData?.precio || "",
        stock: initialData?.stock || "",
    });

    const handleChange = (e) =>{
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) =>{
        e.preventDefault();

        onSubmit({
            nombre: form.nombre,
            precio: Number(form.precio),
            stock: Number(form.stock),
        });
    };

    return(
        <form onSubmit={handleSubmit} className='bg-white p-6 rounded shadow space-y-4'>
          <div>
            <label className='block text-sm font-medium'>
              Nombre
            </label>
            <input 
              type="text"
              name='nombre'
              value={form.nombre}
              onChange={handleChange}
              className='w-full border rounded p-2'
              required/>
          </div>
          <div>
            <label className='block text-sm font-medium'>
              Precio
            </label>
            <input 
              type="number"
              name='precio'
              value={form.precio}
              onChange={handleChange}
              className='w-full border rounded p-2'
              required/>
          </div>
          <div>
            <label className='block text-sm font-medium'>
              Stock
            </label>
            <input 
              type="number"
              name='stock'
              value={form.stock}
              onChange={handleChange}
              className='w-full border rounded p-2'
              required/>
          </div>

          <button type='submit' className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'>
            {submitLabel}
          </button>
        </form>
    )
}

export default productForm;