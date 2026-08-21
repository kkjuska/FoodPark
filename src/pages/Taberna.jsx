import { useContext } from "react";
import { GlobalContext } from "../contexts/GlobalContext";
import Navbar from "../components/Navbar";
import Cardproduto from "../components/Cardproduto";

function Taberna() {
    const { carrinho, setCarrinho, cardapioTaberna } = useContext(GlobalContext)
    return (
        <div className="cont-taberna">
            <Navbar />
            <h1>taberna periodica</h1>
            <img src="./taberna-periodica.png" alt="" className="img-taberna" />
            <h2>Cardapio Da Taberna</h2>
            <div className="cardapio">
                {cardapioTaberna.map((produto) => (
                    <Cardproduto p={produto} key={produto.id} />
                )   
                )}
            </div>
        </div>
    )
}

export default Taberna