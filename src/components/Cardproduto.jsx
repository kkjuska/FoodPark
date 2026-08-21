import React, { useContext } from 'react'
import "./Cardproduto.css"
import { GlobalContext } from '../contexts/GlobalContext'

function Cardproduto({p}) {
    const { adicionarAoCarrinho } = useContext(GlobalContext)
  return (
    <div className='cont-cardproduto'>
        <h3>{p.nome}</h3>
        <p>R${p.preco.toFixed(2).replace( '.' , ',')}</p>
        <button onClick={() => adicionarAoCarrinho(p.id, "taberna")}>➕</button>
    </div>
  )
}

export default Cardproduto