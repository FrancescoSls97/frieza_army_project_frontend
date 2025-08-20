import { Alert } from "bootstrap"
import { Link } from "react-router-dom"
export default function JoinUsPage() {

    function handleSubmit(e) {
        e.preventDefault()
        alert("Your request to join Frieza`s Army has been sent")

    }
    return (
        <>
            <div className="container text-white">
                <div className="text-center m-3">

                    <h1 className="text-white">Join the Frieza`s army</h1>
                    <p className="fs-2">Fill out the form to request for enlistment</p>

                </div>

                <form onSubmit={handleSubmit} className="m-3">

                    <div class="mb-3">
                        <label for="name" class="form-label">Recruit Name</label>
                        <input type="name" class="form-control" id="name" placeholder="Name" />
                    </div>
                    <div class="mb-3">
                        <label for="mail" class="form-label">Email address</label>
                        <input type="email" class="form-control" id="mail" placeholder="yourmail@example.com" />
                    </div>
                    <div class="mb-3">
                        <label for="textarea" class="form-label">Why you wanna join Lord Frieza's Army?</label>
                        <textarea class="form-control" id="textarea" rows="3"></textarea>
                    </div>
                    <select class="form-select" aria-label="Galaxy of Origin">
                        <option selected>Select Galaxy of origin</option>
                        <option value="1">North</option>
                        <option value="2">South</option>
                        <option value="3">Est</option>
                        <option value="4">West</option>
                    </select>
                    <div className="mb-3">
                        <button type="submit" class="btn mb-3">Enter Frieza`s Army</button>
                    </div>

                </form>
                <div className="links m-5 text-center">
                    <p className="fs-3 text-white">See other from our army</p>
                    <button className="btn btn-lg" type="button">
                        <Link to={'/'}>Home</Link>
                    </button>

                    <button className="btn btn-lg" type="button">
                        <Link to={'/LordFriezaPage'}> Meet Lord Frieza </Link>
                    </button>

                    <button className="btn btn-lg" type="button">
                        <Link to={'/EliteSquadPage'}>See the Elite Squad</Link>
                    </button>

                </div>
            </div>
        </>
    )
}


