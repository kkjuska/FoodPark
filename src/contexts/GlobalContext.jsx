import { createContext, useState} from "react";

export const GlobalContext = createContext()

export const GlobalContextProvider = ({children}) => {
// aqui cria as infos salvas no contexto
    const[usuario, setUsuario] = useState("Dona Beta")
    const[carrinho, setCarrinho] = useState([])

    return(
        <GlobalContext.Provider value={{
                usuario, setUsuario, carrinho, setCarrinho
            }}>
            {children}
        </GlobalContext.Provider>
    )
}
