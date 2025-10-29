

export function Destaque(){
    return (
        <section id="destaque" className="destaque">
            <div className="container destaque__conteudo">
                <div className="destaque__texto">
                    <p className="destaque__intro">Desenvolvedor Front-End</p>
                    <h1 className="destaque__titulo">Olá, eu sou <span className="destaque__nome">Seu Nomeson da Silva</span></h1>
                    <p className="destaque__descricao">Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga amet doloribus dolore, possimus laborum natus magni quisquam, voluptatum omnis eius mollitia commodi repudiandae vel veritatis dignissimos nobis sit cum excepturi? <br/>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut qui quas dolores quasi, ipsa, delectus minima incidunt ullam in excepturi recusandae maxime debitis totam, aspernatur hic exercitationem eius nemo aliquam. 
                    </p>
                    <div className="destaque__botoes">
                        <a href="#projetos" className="botao botao-primario">Ver projetos</a>
                        <a href="#" className="botao" target="_blank">Github</a>
                    </div>
                </div>

                <div className="destaque__foto gira">
                    <img src="https://pudim.com.br/pudim.jpg" alt="Foto de perfil" />
                </div>

            </div>


        </section>
    )
}