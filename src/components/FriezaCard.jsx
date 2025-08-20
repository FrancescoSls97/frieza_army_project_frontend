export default function FriezaCard({ info }) {
    return (

        <div className="col">
            <div className="card h-100 mb-3">
                <div className="row g-0">
                    <div className="col-md-4">
                        <img className="cardimg img-fluid rounded-start" src={info.image} alt={info.form} />
                    </div>
                    <div className="col-md-8">
                        <div className="card-body">
                            <h5 className="card-title">{info.form}</h5>
                            <p className="card-text fw-bold">Power Level:</p> {info.power}
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}