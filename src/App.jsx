import { useState } from 'react'
import './App.css'
import MainLayout from './components/layout/MainLayaout'
import { Routes, Route } from 'react-router-dom'

//Vistas
import CreateProduct from "./components/products/CreateProduct"
import ProductList from "./components/products/ProductList"
import UpdateProduct from "./components/products/UpdateProduct"

function App() {

  return (
    <Routes>
        <Route path='/' element={<MainLayout/>}>
           <Route index element={<ProductList/>}/>
           <Route path='products' element={<ProductList/>}/>
           <Route path='products/create' element={<CreateProduct/>}/>
           <Route path='products/:id/edit' element={<UpdateProduct/>}/>
        </Route>
    </Routes>
  )
}

export default App
