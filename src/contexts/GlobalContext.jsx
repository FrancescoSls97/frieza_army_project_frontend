import { createContext, useState, useEffect, useContext } from "react"

const GlobalContext = createContext()

function GlobalProvider({ children }) {

    const api_server_url = import.meta.env.VITE_BACKEND_API_SERVER + import.meta.env.VITE_BACKEND_FRIEZA_INFO_ENDPOINT
    const [friezaInfos, setFriezaInfos] = useState([])
    console.log(api_server_url);

    useEffect(() => {
        fetch(api_server_url)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setFriezaInfos(data)

            })
    }, [])


    return (
        <GlobalContext.Provider value={{
            friezaInfos,
            setFriezaInfos,
        }}> {children} </GlobalContext.Provider>
    )
}

function useGlobalContext() {
    const context = useContext(GlobalContext)

    if (!context) {
        throw new Exception('Usa il GlobalContext nel punto giusto')
    }

    return context
}

export { GlobalProvider, useGlobalContext }