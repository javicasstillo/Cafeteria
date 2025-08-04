import './App.css'
import "bootstrap/dist/css/bootstrap.min.css"
import 'bootstrap/dist/js/bootstrap.bundle.min.js';    
import Form from './components/Form'
import Productos from './components/Productos'
import Nav from './components/Nav';
import {useState } from 'react';
import Table from './components/Table';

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

  return <div>
    <Nav></Nav>
    <Form inputTitulo={inputTitulo} inputDescripcion={inputDescripcion} extraerTitulo={extraerTitulo} extraerDescripcion={extraerDescripcion} handleAgregar={handleAgregar} handleImagenChange={handleImagenChange} validacion={validacion}></Form>
    <Table datos={datos} setDatos={setDatos} inputTitulo={inputTitulo} inputDescripcion={inputDescripcion} extraerTitulo={extraerTitulo} extraerDescripcion={extraerDescripcion} inputImagen={inputImagen} handleImagenChange={handleImagenChange} setInputDescripcion={setInputDescripcion} setInputTitulo={setInputTitulo} setInputImagen={setInputImagen} valiacionModal={validacion} handleDelete={handleDelete}></Table>
    <Productos datos={datos}></Productos>
  </div>
}

export default App
