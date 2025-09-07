const api = "https://rickandmortyapi.com/api/character";
const Personajes = [];
const contenedor = document.querySelector("#contenedor");

async function llamarApi(){
    const respuesta = await fetch(api);
    const data = await respuesta.json();
    const characters = data.results;
    console.log(characters)
    Personajes.push(...characters);
    loadingCharacters(); 
} 


function loadingCharacters() {
    Personajes.forEach(p => {
        const div = document.createElement("div");
        div.innerHTML = `
            <p>${p.name}</p>
            <img src="${p.image}" alt="Este personaje no tiene imagen">

            <div class="card2">
            <p>Estado:${p.status}</p>
            <p>Especie:${p.species}</p>
            

            </div>
           
        `;
        div.classList.add('card')
        contenedor.appendChild(div);
    });
}


llamarApi();
