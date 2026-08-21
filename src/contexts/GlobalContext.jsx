import { createContext, useDebugValue, useState} from "react";

export const GlobalContext = createContext()

export const GlobalContextProvider = ({children}) => {
// aqui cria as infos salvas no contexto
    const[usuario, setUsuario] = useState("Dona Beta")
    const[carrinho, setCarrinho] = useState([
        {
            produto: {
                id: 1000,
                nome: "Coca cola com mentos",
                preco: 25,
            },
            quantidade: 1,
            id: 5555
        }
    ])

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

    function adicionarAoCarrinho(id, restaurante){
        // console.log(carrinho)
        // console.log(id);

        if(restaurante == 'taberna'){
           let novoproduto = cardapioTaberna.find( p => p.id == id)
           console.log(novoproduto)

           setCarrinho([...carrinho, {
            produto: novoproduto,
            quantidade: 1,
            id: Date.now()
           }])

           console.log(carrinho)
        }
    }

    return(
        <GlobalContext.Provider value={{
                usuario, setUsuario, carrinho, setCarrinho, cardapioTaberna, adicionarAoCarrinho
            }}>
            {children}
        </GlobalContext.Provider>
    )
}
