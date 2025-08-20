import { Link } from "react-router-dom"
export default function Header() {
    return (
        <>

            <header className="p-3">
                <nav className="navbar navbar-expand-lg">
                    <div className="container-fluid">

                        <img src="https://static.wikia.nocookie.net/60890fc4-53cd-4fe8-9eea-8a036507ab65/scale-to-width/755" alt="Logo" width="110" height="110" className="d-inline-block align-text-center" />

                        <div className="collapse navbar-collapse">
                            <ul className="navbar-nav">
                                <li className="nav-item"><Link to={'/'} className="navlink">Home</Link></li>
                                <li className="nav-item"><Link to={'/LordFriezaPage'} className="navlink">Meet Lord Frieza</Link></li>
                                <li className="nav-item"><Link to={'/EliteSquadPage'} className="navlink">Elite Squad</Link></li>
                                <li className="nav-item"><Link to={'/JoinUsPage'} className="navlink">Join Us</Link></li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>

        </>
    )
}