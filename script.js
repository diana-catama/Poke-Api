const input = document.getElementById("pokemonInput");
const buscarBtn = document.getElementById("buscarBtn");
const favoritoBtn = document.getElementById("favoritoBtn");
const nombreEl = document.getElementById("nombrePokemon");
const imagenEl = document.getElementById("imagenPokemon");
const listaFavoritos = document.getElementById("card-favoritos");

let pokemonActual = null;

buscarBtn.addEventListener("click", () => {
  const nombre = input.value.toLowerCase().trim();

  if(!nombre){
    Swal.fire({
    icon: 'warning',
    title: 'Incorrecto',
    text: 'Debes ingresar el nombre de un pokemon',
    showConfirmButton: false,
    timer: 2000
});
    return;
  }

  fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
  .then((Response)=>{
    if(!Response.ok) throw new Error("Pokemon no encontrado");
    return Response.json();
  })

  .then((data)=>{
    pokemonActual = {
      name: data.name,
      sprite: data.sprites.front_default
    };

    nombreEl.textContent = data.name.toUpperCase();
    imagenEl.src = data.sprites.front_default;
  })

  .catch((err)=>{
    alert(err.message);
  });
});

favoritoBtn.addEventListener("click", ()=>{
  if(!pokemonActual) return;

  let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

  const existe = favoritos.find(p=> p.name === pokemonActual.name);
  if(!existe){
    favoritos.push(pokemonActual);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    Swal.fire({
    icon: 'success',
    title: '¡Agregado!',
    text: 'El Pokémon se añadió a favoritos.',
    showConfirmButton: false,
    timer: 2000
    });

    mostrarFavoritos();
  }else{
    Swal.fire({
    icon: 'warning',
    title: 'Error',
    text: 'Ese Pokémon ya esta en favoritos.',
    showConfirmButton: false,
    timer: 2000
    });
  }
});

function mostrarFavoritos(){
  const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
  listaFavoritos.innerHTML = "";

  favoritos.forEach((pokemon, index)=>{
    const card = document.createElement("div");
    card.classList.add("favorito-card");

    card.innerHTML = `
    <img src="${pokemon.sprite}" alt="${pokemon.name}">
    <p>${pokemon.name.toUpperCase()}</p>
    <button class="eliminarBtn">❌ Eliminar</button>`;

    card.querySelector(".eliminarBtn").addEventListener("click", ()=>{
      eliminarFavorito(index);
    });
    listaFavoritos.appendChild(card);
  });
};

function eliminarFavorito(index){
  let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
  favoritos.splice(index,1);

  Swal.fire({
  icon: 'warning',
  title: 'Eliminado',
  text: 'El Pokémon fue eliminado de favoritos',
  showConfirmButton: false,
  timer: 2000
});

  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  mostrarFavoritos();
};

mostrarFavoritos();