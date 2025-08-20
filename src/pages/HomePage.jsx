import { Link } from "react-router-dom";

export default function HomePage() {
    return (
        <>

            <main>
                <div className="container">
                    <div id="jumbotron" className="rounded-3">
                        <div className="container-fluid py-5 text-center">
                            <img src="../frieza1.jpg" alt="frieza_rule_planet" />
                        </div>
                    </div>
                    <div className="main text-center">
                        <h1 className="display-5 fw-bold text-white">Frieza's Army</h1>
                        <p className="fs-4 justify-content-center text-white">
                            Welcome to the official intergalactic site of the glorious Frieza's Army, ruled by Lord Frieza, Emperor of the Universe.
                        </p>
                        <div className="links m-5">
                            <button className="btn btn-lg" type="button">
                                <Link to={'/LordFriezaPage'}>Meet Lord Frieza</Link>
                            </button>

                            <button className="btn btn-lg" type="button">
                                <Link to={'/EliteSquadPage'}>See the Elite Squad</Link>
                            </button>

                            <button className="btn btn-lg" type="button">
                                <Link to={'/JoinUsPage'}>Join Us</Link>
                            </button>
                        </div>
                    </div>
                </div>
            </main>

        </>
    )
}