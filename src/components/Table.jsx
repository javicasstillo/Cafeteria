import {useState } from 'react';
function Table({datos, setDatos, inputTitulo, inputDescripcion, inputImagen, setInputTitulo, setInputDescripcion, setInputImagen, extraerTitulo, extraerDescripcion, handleImagenChange, validacionModal, handleDelete}){

    const [itemEditar, setItemEditar] = useState("")

    const handleGuardar = ()=>{
        const edicion =[...datos]
        edicion[itemEditar] = {
            titulo: inputTitulo,
            descripcion: inputDescripcion,
            imagen: inputImagen,
        }

        setDatos(edicion)
    }

    return <div className="container">
        <table className="table table-hover table-responsive">
            <tbody className="text-center">
                <tr>
                    <th>Codigo</th>
                    <th>Titulo</th>
                    <th>Descripcion</th>
                    <th>Imagen</th>
                    <th>Accion</th>
                </tr>
                {datos.length === 0 ? <tr>No hay datos</tr>
                    : datos.map((item, index)=>{
                        return <tr className="align-middle">
                            <td className="mb-0">{index}</td>
                            <td className="mb-0">{item.titulo}</td>
                            <td className="mb-0">{item.descripcion}</td>
                            <td><img src={item.imagen} className="w-25"/></td>
                            <td className="mb-0">
                                <div className="d-flex justify-content-center align-items-center gap-3">
                                    <button className="btn btn-warning text-white" data-bs-toggle="modal" data-bs-target="#miModal" onClick={()=>{
                                        setInputDescripcion(item.descripcion), setInputTitulo(item.titulo), setInputImagen(item.imagen), setItemEditar(index)
                                    }}>Editar</button>
                                    <button className="btn btn-danger" onClick={() => handleDelete(item)}>Borrar</button>
                                </div>
                            </td>
                        </tr>
                    })
                }
            </tbody>
        </table>

        <div className="modal fade" id="miModal" tabIndex="-1" aria-labelledby="miModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">

                    <div className="modal-header">
                        <h5 className="modal-title" id="miModalLabel">Editar Productos</h5>
                    </div>

                    <form className="d-flex flex-column align-items-center gap-3">
                        <div className="d-flex flex-column mt-4 gap-3">
                            <label htmlFor="titulo" className="mt-1">Titulo:</label>
                            <input type="text" name="titulo" className="form-control w-100"  value={inputTitulo} onChange={extraerTitulo}/>
                        </div>
                        <div className="d-flex flex-column gap-3 mb-4">
                            <label htmlFor="descripcion" className="mt-1">Descripcion:</label>
                            <input type="text" name="pais" className="form-control w-100" value={inputDescripcion} onChange={extraerDescripcion}/>
                        </div>
                        <div className="d-flex flex-column align-items-center gap-3 mb-4">
                            <img src={inputImagen} alt="Vista previa" className="w-50 rounded mb-2"/>
                            <input type="file" name="imagen" className="form-control w-75" onChange={handleImagenChange}/>
                        </div>
                    </form>
                    <p className="mb-0 text-center text-danger mb-4">{validacionModal}</p>


                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Salir</button>
                        <button type="button" className="btn btn-primary" onClick={handleGuardar} >Guardar</button>
                    </div>
                </div>
            </div>
      </div>
    </div>
}
export default Table