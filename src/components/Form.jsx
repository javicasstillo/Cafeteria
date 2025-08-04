function Form ({extraerTitulo, extraerDescripcion, handleAgregar, handleImagenChange, inputTitulo, inputDescripcion, validacion}){

    return <div className="container py-3">
        <form className="d-flex flex-column gap-3">
            <div className="d-flex flex-column gap-3">
                <label htmlFor="titulo">Titulo del producto:</label>
                <input type="text" name="titulo" className="form-control" value={inputTitulo} onChange={extraerTitulo}/>
            </div>

            <div className="d-flex flex-column gap-3">
                <label htmlFor="descripcion">Descripcion del producto:</label>
                <input type="text" name="descripcion" className="form-control" value={inputDescripcion} onChange={extraerDescripcion} />
            </div>
            
            <div className="d-flex flex-column gap-3">
                <label htmlFor="subir">Imagen del producto:</label>
                <input type="file" name="subir" className="form-control" onChange={handleImagenChange}/>
            </div> 

            <div className="text-end">
                <button className="btn btn-warning text-white w-25" onClick={handleAgregar}>Agregar</button>
            </div>
            
        </form>

        <p className="text-center text-danger">{validacion}</p>
    </div>
}

export default Form