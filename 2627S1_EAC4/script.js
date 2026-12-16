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

    await obtenirLlibres();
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
                <span><b>ISBN:</b> ${llibre.isbn}</span>
                <b>Títol:</b> ${llibre.title}
            `;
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



