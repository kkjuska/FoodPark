import { createContext, useDebugValue, useState} from "react";

export const GlobalContext = createContext()

export const GlobalContextProvider = ({children}) => {
// aqui cria as infos salvas no contexto
    const[usuario, setUsuario] = useState("Dona Beta")
    const[carrinho, setCarrinho] = useState([])

    const[cardapioTaberna, setCardapioTaberna] = useState([
        {
            id: 0,
            nome: "Coca cola com mentos",
            preco: 25,
        },
        {
            id: 1,
            nome: "Vinagre com limão",
            preco: 5,
        },
        {
            id: 2,
            nome: "Pepsi Twist",
            preco: 8,
        }
    ])

    return(
        <GlobalContext.Provider value={{
                usuario, setUsuario, carrinho, setCarrinho, cardapioTaberna 
            }}>
            {children}
        </GlobalContext.Provider>
    )
}
