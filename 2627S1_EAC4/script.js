const URL = "http://localhost:3000/books";
let isbnInput = document.getElementById('isbn');
let titolInput = document.getElementById('title');
let formulari = document.getElementById('book-form');
let btnAfegir = document.getElementById('btnAfegir');
let llistaLlibres = document.getElementById('llibreria');
let llibreria = [];
window.onload = function() {

    obtenirLlibres();
}

formulari.addEventListener("submit", async (event) => {
    event.preventDefault();
    let llibre = {
        'isbn': isbnInput.value,
        'title': titolInput.value,
    };

    console.log("Llibre que s'enviarà:", llibre);

    try{
        let resultat = crearLlibre(llibre);
        console.log("Llibre creat:  ", resultat)
    }catch(err){
        throw err;
    }
   
    isbnInput.textContent = "";
    titolInput.textContent = "";

    llistaLlibres.innerHTML = "";

    obtenirLlibres();
});


async function obtenirLlibres(){
    try{
        
        let resposta = await fetch(URL);

        if(!resposta.ok){
            throw new Error(`No s'han trobat llibres a la biblioteca.`);
        }

        let llibres = await resposta.json();


        for(let llibre of llibres){
            let li = document.createElement('li');
            li.innerHTML = `
                <div><b>ISBN:</b> ${llibre.isbn}
                <p><b>Títol:</b> ${llibre.title}</p>
                   
            `;
            li.innerHTML += llibre.available = 1 ? `<button commandfor=btnLlibre${llibre.id} command="accioLlibre" value="agafar">Agafar</button>` : `<button>No disponible</button>`;
            li.innerHTML += `<button commandfor=btnLlibre${llibre.id} command="accioLlibre" value="eliminar">Eliminar</button></div>`;

            llibre = {
                'isbn': llibre.isbn,
                'titol': llibre.title,
                'disponible': llibre.available,
            };
            llibreria.push(llibre);
            llistaLlibres.append(li);
        }
        
        console.log(llibreria);

    }catch(error){
        console.log(`Error en la càrrega: `, error.message);
    }
}

async function crearLlibre(llibre) {
  try {
    const resposta = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(llibre),
    });
    if (!resposta.ok) throw new Error(`Error HTTP: ${resposta.status}`);
    return await resposta.json();
  } catch (error) {
    console.error('Error en crear llibre:', error);
    throw error;
  }
}

async function eliminarLlibre(id) {
    try{
        const resposta = await fetch(URL += `/` + id,{
            method: 'DELETE',
        }) 
        if(!resposta.ok){
            throw new Error(`Error HTTP: ${resposta.status}`);
        }
        let data = resp.json();
        
    }catch(err){
        throw err;
    }
}



