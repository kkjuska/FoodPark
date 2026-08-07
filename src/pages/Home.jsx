import { useContext } from 'react'
import Navbar from '../components/Navbar'
import { GlobalContext } from '../contexts/GlobalContext'
import { useNavigate } from 'react-router-dom'
import "./paginas.css"


function Home() {
    const{ usuario } = useContext(GlobalContext)
    const navigate = useNavigate()

    function testarNavigate(){
        navigate('/pagina3')
    }
  return (
    <div className='container-home'>
        <Navbar />
        <img src="./food-park.png" alt="" className='img-park'/>
        <h1>Food Park</h1>
        <p>Usuário: {usuario}</p>
        <button onClick={testarNavigate}>Testar navigate</button>
    </div>
  )
}

export default Home