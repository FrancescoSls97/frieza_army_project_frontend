import { Link } from "react-router-dom"
import Card from "../components/SquadCard"
import { useEffect, useState } from "react"



export default function EliteSquadPage() {

    const squad_api = import.meta.env.VITE_BACKEND_API_SERVER + import.meta.env.VITE_BACKEND_SQUAD_INFO_ENDPOINT
    const [squadInfos, setSquadInfos] = useState([])
    console.log(squad_api);

    useEffect(() => {
        fetch(squad_api)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setSquadInfos(data)

            })
    }, [])

    return (
        <>
            <div className="container text-center mt-3 text-white">
                <section>
                    <div className="description">
                        <h1>The Ginyu Force</h1>
                        <p className="fs-2">Here`s the Ginyu Force, an elite squad of 5 powerful warriors chosen by Lord Frieza himself</p>
                        <p className="fs-3">We have a special video introduction</p>
                        <iframe width="800" height="550" src="https://www.youtube.com/embed/Ezrbyf6t9mY?si=w8eRv0hWCs90OMfR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                    </div>
                    <div className="squad m-5">
                        <h2>Take a look to every member of the Ginyu Force</h2>
                        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
                            {squadInfos.map(squad => (
                                <Card squad={squad} key={squad.id} />
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3>Wanna join the Ginyu Force?</h3>
                        <p className="fs-3">You think you are qualified to join the Ginyu Force? The Captain will test you to see if you  are strong enough to join the Elite Squad. To take the test just ask to one of the members.</p>
                    </div>
                </section>

                <div className="links m-5">
                    <p className="fs-3 text-white">See other from our army</p>
                    <button className="btn btn-lg" type="button">
                        <Link to={'/'}>Home</Link>
                    </button>

                    <button className="btn btn-lg" type="button">
                        <Link to={'/LordFriezaPage'}>Meet Lord Frieza</Link>
                    </button>

                    <button className="btn btn-lg" type="button">
                        <Link to={'/JoinUsPage'}>Join Us</Link>
                    </button>
                </div>
            </div>
        </>
    )
}