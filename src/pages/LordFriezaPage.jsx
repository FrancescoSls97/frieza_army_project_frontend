import { Link } from "react-router-dom"
import Card from "../components/FriezaCard"
import { useGlobalContext } from "../contexts/GlobalContext"

export default function LordFriezaPage() {

    const { friezaInfos } = useGlobalContext()
    return (

        <>
            <div className="intro text-white text-center m-2 p-2">
                <h1>Lord Frieza, emperor of the universe</h1>
                <p className="fs-3">Take a look of all Lord Frieza's forms and powers</p>
            </div>
            <div className="container">
                <div className="descriptions">
                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
                        {friezaInfos.map(info => (
                            <Card info={info} key={info.id} />
                        ))}
                    </div>
                </div>
                <div className="more m-3">
                    <p className="text-white text-center fs-3">Lord Frieza becomes stronger day by day, we will update this section immediateley when our emperor gain new and more incredible powers</p>
                </div>

                <div className="links m-5 text-center">
                    <p className="fs-3 text-white">See other from our army</p>
                    <button className="btn btn-lg" type="button">
                        <Link to={'/'}>Home</Link>
                    </button>

                    <button className="btn btn-lg" type="button">
                        <Link to={'/EliteSquadPage'}>See the Elite Squad</Link>
                    </button>


                    <button className="btn btn-lg" type="button">
                        <Link to={'/JoinUsPage'}> Join Us </Link>
                    </button>
                </div>
            </div>

        </>
    )
}