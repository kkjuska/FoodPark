import { useContext, useState } from 'react'
import Navbar from '../components/Navbar'
import { GlobalContext } from '../contexts/GlobalContext'
import { useNavigate } from 'react-router-dom'
import "./paginas.css"


function Home() {
    const{ usuario } = useContext(GlobalContext)
    let pontos = 1234
    const{ carrinho, setCarrinho} = useState([{
          nome: 'nescau batizado com açucar',
          quantidade: 1,
          preco: 10
    }])
  return (
    <div className='container-home'>
        <Navbar />
        <h1>Food Park</h1>
        <img src="./food-park.png" alt="" className='img-park'/>
        {/* <p>Usuário: {usuario}</p>
        <button onClick={testarNavigate}>Testar navigate</button> */}
    </div>
  )
}

export default Home