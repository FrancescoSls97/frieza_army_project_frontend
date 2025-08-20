import { BrowserRouter, Routes, Route } from "react-router-dom"
import DefaultLayout from "./layout/DefaultLayout"
import { GlobalProvider } from "./contexts/GlobalContext"
import HomePage from "./pages/HomePage"
import LordFriezaPage from "./pages/LordFriezaPage"
import EliteSquadPage from "./pages/EliteSquadPage"
import JoinUsPage from "./pages/JoinUsPage"

function App() {

  return (
    <>
      {/*Utilizzo Global Context*/}
      <GlobalProvider>

        {/*Ricerca alle Routes */}
        <BrowserRouter>
          {/*Collegamento dalle Rotte */}
          <Routes>
            {/*Definizione singole rotte prima da un component poi definire i path*/}
            <Route Component={DefaultLayout}>

              <Route path="/" Component={HomePage} />
              <Route path="/LordFriezaPage" Component={LordFriezaPage} />
              <Route path="/EliteSquadPage" Component={EliteSquadPage} />
              <Route path="/JoinUsPage" Component={JoinUsPage} />
            </Route>
          </Routes>
        </BrowserRouter>

      </GlobalProvider>

    </>
  )
}

export default App
