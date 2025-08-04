function Login(){
    return <div className="container my-3">
        <div className="d-flex flex-column gap-3 align-items-center">
            <div className="d-flex flex-column gap-3">
                <label htmlFor="usuario">Usuario:</label>
                <input type="text" className="form-control"  name="usuario"/>
            </div>
            <div className="d-flex flex-column gap-3">
                <label htmlFor="contraseña">Contraseña</label>
                <input type="password" className="form-control " name="contraseña"/>
            </div>
        </div>
    </div>
}

export default Login