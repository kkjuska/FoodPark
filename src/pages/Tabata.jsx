import Navbar from '../components/Navbar'

function Tabata() {
  return (
    <div className='container-tabata'>
        <Navbar />
        <h1>Batata da tabata</h1>
        <img src="./tabata.png" alt="" className='tabata-logo'/>
        <h2>cardapio</h2>
        <p>Aqui a batata é estrela, o resto é coadjuvante</p>
        <h3>entradinhas</h3>
          <ul>
            <li>Batatinha da Casa – mini batatas rústicas com páprica, alho e maionese verde.</li>
            <li>Bolinho de Batata Cremosa – recheado com queijos e temperos secretos da Tabata.</li>
            <li>Batata no Palito – batata espiral crocante servida com 3 molhos (cheddar, barbecue e maionese de ervas).</li>
          </ul>
        <h3>Batatas Recheadas</h3>
          <ul>
            <li>Batata da Tabata – recheio de carne desfiada, catupiry e bacon crocante.</li>
            <li>VeggiePatata – cogumelos salteados, tomate seco, rúcula e queijo de castanha.</li>
            <li>Batatalhona 4 Queijos – muçarela, gorgonzola, parmesão e requeijão.</li>
          </ul>
        <h3>Classicos Repaginados</h3>
          <ul>
            <li>Nhoque Crocante de Batata Doce – servido com molho de ervas e lascas de parmesão.</li>
            <li>Batata Gratinada à Parisiense – camadas de batata, presunto, queijo e molho branco.</li>
            <li>Tábua Rústica Tabata – mix de batatas rústicas, chips e noisette com molhos.</li>
          </ul>
          <h3>Sandubas & wraps da batata</h3>
          <ul>
            <li>Burguer da Batata – hambúrguer de batata e carne, cheddar, cebola caramelizada no pão brioche.</li>
            <li>Wrap da Tabata – wrap de batata grelhada com frango e molho especial.</li>
            <li>Batataco – taco com massa de batata frita recheado com chili e sour cream.</li>
          </ul>
          <h3>Doces de Batata</h3>
          <ul>
            <li>Doce da Tabata – doce de batata-doce roxa com leite de coco e crocante de castanha.</li>
            <li>Batatinha Açucarada – batatinhas baby fritas com açúcar e canela, servidas com doce de leite.</li>
            <li>Brownie de Batata – sim, brownie de batata com ganache amargo e recheio surpresa!</li>
          </ul>
    </div>
  )
}

export default Tabata