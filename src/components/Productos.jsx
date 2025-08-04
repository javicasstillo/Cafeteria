function Productos({datos}){
    return <div className="container py-3">
        <div className="row gy-3">
                {datos.map((item, index)=>{
                return <div className="col-3">
                    <div key={index} className="card h-100">
                        <img src={item.imagen} className="alto w-100"></img>
                        <h3 className="text-center">{item.titulo}</h3>
                        <p className="lead text-center">{item.descripcion}</p>
                    </div> 
                </div>
            })}
            </div>
        </div>
}
export default Productos

