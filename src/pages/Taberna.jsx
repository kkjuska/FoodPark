import { useContext } from "react";
import { GlobalContext } from "../contexts/GlobalContext";
import Navbar from "../components/Navbar";

function Taberna() {
    const{ carrinho, setCarrinho, cardapioTaberna } = useContext(GlobalContext)
    return (
    <div className="cont-taberna">
        <Navbar />
        <h1>taberna periodica</h1>
        <img src="./taberna-periodica.png" alt="" className="img-taberna" />
    </div>
    )
}

export default Taberna