
# Proyecto Frontend de Gestión de Productos (React)

Este proyecto es una aplicación de página única (SPA) construida con React y Vite, diseñada para interactuar con una API RESTful de Django para la gestión de productos (CRUD: Crear, Leer, Actualizar, Eliminar). La arquitectura está cuidadosamente estructurada para promover la mantenibilidad, escalabilidad y la aplicación de buenas prácticas de desarrollo de software.

Esta documentación sirve como una guía exhaustiva de la estructura, decisiones de diseño y patrones de implementación del proyecto.

---

## 🚀 Getting Started

Sigue estos pasos para levantar el entorno de desarrollo local.

### Prerrequisitos

- [Node.js](https://nodejs.org/) (versión 18.x o superior)
- [npm](https://www.npmjs.com/) (generalmente se instala con Node.js)

### Instalación y Ejecución

1.  **Clona el repositorio**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd <NOMBRE_DEL_DIRECTORIO>
    ```

2.  **Instala las dependencias**
    Ejecuta el siguiente comando en la raíz del proyecto para instalar todas las librerías necesarias.
    ```bash
    npm install
    ```

3.  **Inicia el servidor de desarrollo**
    Este comando iniciará el servidor de Vite, generalmente en `http://localhost:5173`. La aplicación se recargará automáticamente cada vez que realices cambios en el código.
    ```bash
    npm run dev
    ```

---

## 🏛️ Arquitectura y Flujo de Datos

El proyecto se fundamenta en el principio de **Separación de Intereses**, donde cada módulo tiene una única responsabilidad. Esto desacopla la lógica de la interfaz de usuario (UI), la gestión del estado y la comunicación con la API.

El flujo de datos es unidireccional, lo que hace que la aplicación sea predecible y fácil de depurar:

1.  **Vista (Componente React)**: El usuario realiza una acción (ej. llena un formulario y hace clic en "Guardar").
2.  **Hook (`useProducts`)**: El componente invoca una función obtenida a través de este hook personalizado (`addProduct`, `updateProduct`, etc.), que sirve como un puente limpio hacia la lógica de estado.
3.  **Contexto (`ProductsContext`)**: El hook interactúa con el contexto, que es el orquestador principal. El contexto llama al servicio API correspondiente.
4.  **Servicio (`products.service.js`)**: Esta capa contiene la lógica de comunicación HTTP. Llama a la función específica que se corresponde con un endpoint de la API de Django.
5.  **Instancia de API (`api.js`)**: El servicio utiliza una instancia pre-configurada de Axios para realizar la petición HTTP. Esto centraliza la configuración de la `baseURL`, headers y posibles interceptores.
6.  **Actualización del Estado**: La respuesta de la API regresa por el mismo camino. El servicio la devuelve al contexto, que actualiza su estado interno (`products`, `loading`, `error`).
7.  **Re-renderizado de la Vista**: Al cambiar el estado en el contexto, todos los componentes que lo consumen (a través del hook `useProducts`) se re-renderizan automáticamente para reflejar los nuevos datos.

---

## 🛠️ Librerías y Herramientas

-   **Vite**: Utilizado como la herramienta de construcción y servidor de desarrollo por su excepcional velocidad y experiencia de desarrollo (HMR).
-   **React**: La biblioteca principal para construir interfaces de usuario declarativas y basadas en componentes.
-   **React Router (`react-router-dom`)**: Gestiona la navegación del lado del cliente, permitiendo una experiencia de SPA fluida sin recargas de página.
-   **Axios**: Cliente HTTP para realizar peticiones a la API. Se eligió por su facilidad de uso, configuración centralizada mediante instancias y capacidades avanzadas como los interceptores.
-   **ESLint**: Herramienta de "linting" para mantener una calidad de código consistente, detectar errores potenciales y asegurar que se sigan las convenciones del proyecto.

---

## 🧠 Deep Dive: El Patrón del Formulario Reutilizable (`ProductForm.jsx`)

El componente `ProductForm.jsx` es una pieza central de la aplicación y un ejemplo perfecto de cómo construir componentes de UI complejos, desacoplados y reutilizables en React.

### El Problema: Duplicación de Código

En una aplicación CRUD, los formularios para "Crear" y "Actualizar" son visualmente idénticos o muy similares. Una implementación ingenua crearía dos formularios separados, `CreateProductForm` y `UpdateProductForm`, duplicando el JSX, los estados y las validaciones, lo cual es una pesadilla de mantenimiento.

### La Solución: Un Componente "Tonto" pero Configurable

`ProductForm.jsx` resuelve esto siendo un **componente controlado "tonto" (o de presentación)**. "Tonto" significa que no conoce la lógica de negocio; no sabe cómo crear o actualizar un producto. Su única responsabilidad es:
1.  Gestionar el estado interno de sus campos de entrada.
2.  Mostrar los datos iniciales que se le proporcionan.
3.  Invocar una función `onSubmit` (que recibe a través de `props`) cuando el usuario envía el formulario, pasándole los datos que ha recopilado.

### Anatomía del Componente

#### 1. Estado Interno (Componente Controlado)
El formulario utiliza `useState` para cada campo, convirtiéndolo en un componente controlado. Esto significa que el estado de React es la única fuente de verdad para los valores de los inputs.

```jsx
// Dentro de ProductForm.jsx
const [name, setName] = useState('');
const [price, setPrice] = useState(0);
const [description, setDescription] = useState('');

// ... en el JSX
<input
  type="text"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
```

#### 2. Props para la Reutilización
El componente se configura a través de `props`:

-   `productToEdit` (Objeto, opcional): Contiene los datos de un producto existente.
-   `onSubmit` (Función, requerida): La función que se ejecutará al enviar el formulario.
-   `isEditing` (Booleano, opcional): Un flag para cambiar elementos de la UI (ej. el texto de un botón).

#### 3. Populando el Formulario para Edición (`useEffect`)
Cuando se proporciona `productToEdit`, un hook `useEffect` se encarga de rellenar el estado interno del formulario con los datos de ese producto. Se ejecuta cada vez que `productToEdit` cambia.

```jsx
// Dentro de ProductForm.jsx
useEffect(() => {
  if (productToEdit) {
    setName(productToEdit.name);
    setPrice(productToEdit.price);
    setDescription(productToEdit.description);
  }
}, [productToEdit]);
```

#### 4. Manejo del Envío
La función `handleSubmit` interna previene el comportamiento por defecto del formulario, empaqueta el estado local en un objeto y lo pasa a la función `onSubmit` recibida por props.

```jsx
// Dentro de ProductForm.jsx
const handleSubmit = (e) => {
  e.preventDefault();
  // Validación de datos podría ir aquí
  const formData = { name, price, description };
  onSubmit(formData); // ¡Aquí está la magia! Llama a la función que le pasaron.
};
```

### Cómo se Utiliza en la Práctica

#### `CreateProduct.jsx` (Caso de Creación)
Este componente renderiza `ProductForm` en su estado más simple.

```jsx
// Dentro de CreateProduct.jsx
import { useProducts } from '../hooks/useProducts';
import ProductForm from './ProductForm';

function CreateProduct() {
  const { addProduct } = useProducts(); // Obtiene la función del contexto

  const handleCreate = (formData) => {
    // Lógica específica de creación
    console.log('Creando producto con:', formData);
    addProduct(formData);
  };

  return (
    <div>
      <h2>Crear Nuevo Producto</h2>
      <ProductForm onSubmit={handleCreate} />
    </div>
  );
}
```
**Observaciones**:
- No se pasa `productToEdit`, por lo que el formulario aparece vacío.
- La prop `onSubmit` es una función que sabe cómo *crear* un producto.

#### `UpdateProduct.jsx` (Caso de Edición)
Este componente obtiene los datos del producto y se los pasa a `ProductForm`.

```jsx
// Dentro de UpdateProduct.jsx
import { useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductForm from './ProductForm';

function UpdateProduct() {
  const { id } = useParams();
  const { products, updateProduct } = useProducts();
  
  // Encuentra el producto a editar (en una app real, esto podría requerir una carga)
  const product = products.find(p => p.id === parseInt(id));

  const handleUpdate = (formData) => {
    // Lógica específica de actualización
    console.log(`Actualizando producto ${id} con:`, formData);
    updateProduct(id, formData);
  };

  return (
    <div>
      <h2>Editar Producto</h2>
      <ProductForm 
        onSubmit={handleUpdate}
        productToEdit={product}
        isEditing={true}
      />
    </div>
  );
}
```
**Observaciones**:
- Se pasa `productToEdit`, por lo que el formulario se rellena con los datos existentes.
- La prop `onSubmit` es una función que sabe cómo *actualizar* un producto, utilizando el `id`.

Este patrón es extremadamente poderoso y es fundamental para construir aplicaciones React escalables y mantenibles.

---

## 📁 Análisis Exhaustivo de la Estructura de Directorios

### Directorios Raíz

-   `public/`: Contiene archivos estáticos que no son procesados por Vite. Se copian tal cual en el directorio de `build`. Ideal para favicons, `robots.txt` o fuentes.
-   `src/`: Contiene todo el código fuente de nuestra aplicación.

### `src/` (Código Fuente)

-   **`main.jsx`**: **Punto de entrada de la aplicación**. Aquí, `ReactDOM` renderiza el componente principal (`<App />`) en el DOM. Es responsable de configurar los proveedores globales que deben envolver a toda la aplicación, como `<BrowserRouter>` para el enrutamiento y `<ProductsProvider>` para el estado global.

-   **`App.jsx`**: **Componente raíz de la aplicación**. Su responsabilidad principal es definir la estructura de las rutas utilizando `react-router-dom`. No contiene lógica de negocio, solo la disposición de las páginas.

-   `index.css` & `App.css`: Archivos de estilos globales. `index.css` suele usarse para resets o estilos que afectan a la etiqueta `<body>`, mientras que `App.css` puede contener estilos para el componente `App` o clases de utilidad globales.

-   `assets/`: Almacena activos estáticos como imágenes SVG o PNG que son importados y utilizados directamente dentro de los componentes de React. A diferencia de `public/`, estos archivos son procesados y optimizados por Vite durante el build.

-   **`services/` - La Capa de Datos**:
    -   `api.js`: Centraliza la configuración de Axios.
    -   `products.service.js`: Abstrae los endpoints de la API de productos.

-   **`context/` y `hooks/` - La Capa de Estado**:
    -   `context/ProductsContext.jsx`: Define el "almacén" de estado global para los productos.
    -   `hooks/useProducts.jsx`: Hook personalizado para facilitar el consumo del contexto en los componentes.

-   **`components/` - La Capa de Vista (UI)**:
    -   `ui/`: Componentes genéricos y de presentación (`Button.jsx`).
    -   `layout/`: Componentes que definen la estructura visual (`MainLayaout.jsx`, `Sidebar.jsx`). `MainLayaout.jsx` contiene el `<Outlet />` de React Router para renderizar las rutas anidadas.
    -   `products/`: Componentes de dominio específico para productos (`ProductList.jsx`, `CreateProduct.jsx`, `UpdateProduct.jsx`, `ProductForm.jsx`)
