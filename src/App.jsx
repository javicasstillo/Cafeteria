import './App.css'
import "bootstrap/dist/css/bootstrap.min.css"
import 'bootstrap/dist/js/bootstrap.bundle.min.js';    
import Form from './components/Form'
import Productos from './components/Productos'
import Nav from './pages/Nav';
import Footer from './pages/Footer';
import {useState } from 'react';
import Table from './components/Table';
import { BrowserRouter, Routes } from 'react-router';
import Home from './pages/Home';
import { Route } from 'react-router';
import Login from './pages/Login';

function App() {
  const [datos, setDatos] = useState([])
  const [inputTitulo, setInputTitulo] = useState("")
  const [inputDescripcion, setInputDescripcion] = useState("")
  const [inputImagen, setInputImagen] = useState("")
  const [validacion, setValidacion] = useState("")
  const [validacionModal, setValidacionModal] = useState("")

  const extraerTitulo = (e)=>{
    setInputTitulo(e.target.value)
  }

  const extraerDescripcion = (e)=>{
    setInputDescripcion(e.target.value)
  }


  const handleImagenChange = (e) => {
        const archivo = e.target.files[0];
        if (archivo) {
            const imagenURL = URL.createObjectURL(archivo);
            setInputImagen(imagenURL);
        }
    };

  const handleAgregar = (e)=>{
        e.preventDefault()
        const nuevoProducto = {
            titulo: inputTitulo,
            descripcion: inputDescripcion,
            imagen: inputImagen
        }

        if (nuevoProducto.titulo === "" || nuevoProducto.descripcion === "" || nuevoProducto.imagen === ""){
          setValidacion("No llenaste todos los campos. Por favor no dejes ningun campo vacio.")
          return
        }

        setDatos([...datos, nuevoProducto])
        setInputDescripcion("")
        setInputTitulo("")
        setValidacion("")
    }

    const handleDelete = (objeto)=>{
      const nuevosDatos = datos.filter((item)=>{
        return item !== objeto
      })
      setDatos(nuevosDatos)
    }

  return (
    <>
      <BrowserRouter>
          <Nav></Nav>
          <main>
            <Routes>
              <Route path='/' element={<Home></Home>}></Route>
              <Route path='/login' element={<Login></Login>}></Route>
              <Route path='/cargarProductos' element={<Form inputTitulo={inputTitulo} inputDescripcion={inputDescripcion} extraerTitulo={extraerTitulo} extraerDescripcion={extraerDescripcion} handleAgregar={handleAgregar} handleImagenChange={handleImagenChange} validacion={validacion} ></Form>}></Route>
              <Route path='/editarProductos' element={<Table datos={datos} setDatos={setDatos} inputTitulo={inputTitulo} inputDescripcion={inputDescripcion} extraerTitulo={extraerTitulo} extraerDescripcion={extraerDescripcion} inputImagen={inputImagen} handleImagenChange={handleImagenChange} setInputDescripcion={setInputDescripcion} setInputTitulo={setInputTitulo} setInputImagen={setInputImagen} valiacionModal={validacion} handleDelete={handleDelete} ></Table>}></Route>
              <Route path='/verProductos' element={<Productos datos={datos} ></Productos>} ></Route>
            </Routes>
          </main>
          <Footer></Footer>
      </BrowserRouter>
  </>
  )
}

export default App
