
export const Card = (props) => {
    return (

        <div className="col-md-3">
            <div className="card">
                <img src={props.imagen} className="card-img-top" alt="..." style={{ height: "400px", objectFit: "cover" }} />
                <div className="card-body">
                    <h5 className="card-title">{props.titulo}</h5>
                    <p className="card-text">{props.texto}</p>
                    <a href="#" className="btn btn-primary">Más información</a>
                </div>
            </div>
        </div>
    );
};
