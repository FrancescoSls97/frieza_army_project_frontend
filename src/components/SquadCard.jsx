export default function SquadCard({ squad }) {
    return (
        <div className="col">
            <div className="card h-100 mb-3">
                <div className="row g-0">
                    <div className="col-md-4">
                        <img className="cardimg img-fluid rounded-start" src={squad.image} alt={squad.member_name} />
                    </div>
                    <div className="col-md-8">
                        <div className="card-body">
                            <h5 className="card-title">{squad.member_name}</h5>
                            <p className="card-text fw-bold">Description:</p>{squad.member_description}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}