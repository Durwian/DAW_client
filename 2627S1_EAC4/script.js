const URL = "http://localhost:3000/books";
let isbnInput = document.getElementById('isbn');
let titolInput = document.getElementById('title');
let formulari = document.getElementById('book-form');
let btnAfegir = document.getElementById('btnAfegir');
let btnEliminar = document.getElementById('btnEliminar');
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

    console.log("Llibre que s'envia:", llibre);

    try{
        let resultat = await crearLlibre(llibre);
        console.log("Llibre creat:  ", resultat)
    }catch(err){
        throw err;
    }
   
    isbnInput.textContent = "";
    titolInput.textContent = "";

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
            li.classList.add('card');

            li.innerHTML = `
                <div class="d-flex justify-content-between align-items-center gap-3">

                    <div>
                        <b>ISBN:</b> ${llibre.isbn}
                        <p class="mb-0 ${llibre.available === 0 ? "text-decoration-line-through" : ""}"><b>Títol:</b> ${llibre.title}</p>
                    </div>

                    <div class="d-flex flex-column gap-2">
                        ${llibre.available == 1
                            ? `<button type="button" class="btn btn-primary btn-sm" onclick="canviarDisponibilitat(${llibre.id})">
                                Préstec
                            </button>`
                            : `<button type="button" class="btn btn-secondary btn-sm" onclick="canviarDisponibilitat(${llibre.id})">
                                Retorn
                            </button>`
                        }

                        <button type="button" class="btn btn-danger btn-sm"
                            onclick="eliminarLlibre(${llibre.id})">
                            Eliminar
                        </button>

                    </div>
                </div>
            `;

            llistaLlibres.append(li);
            llibre = {
                'isbn': llibre.isbn,    
                'titol': llibre.title,
                'disponible': llibre.available,
            };
            llibreria.push(llibre);
           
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

    await renderitzarLlista();

  } catch (error) {
    console.error('Error en crear llibre:', error);
    throw error;
  }
}

async function eliminarLlibre(id) {
    try{
        const resposta = await fetch(`${URL}/${id}`,{
            method: 'DELETE'
        });
         
        if(!resposta.ok){
            throw new Error(`Error HTTP: ${resposta.status}`);
        }

        console.log("llibre eliminat amb IBAN: ", id );

        await renderitzarLlista();

    } catch (err) {
        console.error('No s\'ha pogut eliminar el llibre:', err);
    }
}


async function canviarDisponibilitat(id){
    try{
        let resllibres = await fetch(URL);
        
        if (!resllibres.ok) {
            throw new Error(`Error HTTP: ${resllibres.status}`);
        }
        
        let llibres = await resllibres.json();
        let llibreActualitzat;
        
        for(let llibre of llibres){
            if(llibre.id === id){
                llibre.available = llibre.available === 0 ? 1 : 0;
                llibreActualitzat = llibre;
                break;
            }
        }

        let resposta = await fetch(`${URL}/${id}`,{
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({available: llibreActualitzat.available}),
        });

        if(!resposta.ok){
            throw new Error(`Error HTTP: ${resposta.status}`);
        }

        console.log("Llibre :", llibreActualitzat.title, llibreActualitzat.available = 0 ? ", en préstec." : ", retornat i ara disponible.");

        await renderitzarLlista();
    }catch(err){
        console.error('No s\'ha pogut veure la disponibilitat del llibre per: ', err);
    }
}

async function renderitzarLlista(){
    document.querySelectorAll('button').forEach((boto) => {
        boto.addEventListener('click', (e) => {
            e.target.classList.add("pow");
        });
    });
    llistaLlibres.innerHTML = "";
    await obtenirLlibres();
}

