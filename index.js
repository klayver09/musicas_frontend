const urlBackend = "http://localhost:3000";
const listaMusicas = document.querySelector("#listaMusicas");


async function buscarMusicas() {

    const resposta = await fetch(urlBackend);
    
    const musicas = await resposta.json();

    musicas.forEach((musica) => {

       
        listaMusicas.innerHTML += `
            <div class="card">
                <h3>${musica.titulo}</h3>
                <p>Artista: ${musica.artista}</p>
                <p>Gênero: ${musica.genero}</p>
                <p>Ano: ${musica.ano}</p>
                <p>Duração: ${musica.duracao}</p>

                <a href="editar.html?id=${musica.id}">
                    Editar
                </a>
                <button class="apagar" onclick="apagarMusica(${musica.id})">Apagar</button>
            </div>
        `;
    });
}
buscarMusicas()

async function apagarMusica(id) {

    const confirmou = confirm("Tem certeza que quer apagar essa música?");

    if (!confirmou) {
        return;
    }

    const resposta = await fetch(`${urlBackend}/apagar/${id}`, {
        method: "DELETE"
    });

    const mensagem = await resposta.json();

    alert(mensagem.mensagem);

    
}

buscarMusicas();
