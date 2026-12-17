const URL = "http://localhost:3000/books";
let isbnInput = document.getElementById('isbn');
let titolInput = document.getElementById('title');
let formulari = document.getElementById('book-form');
let btnAfegir = document.getElementById('btnAfegir');
let btnEliminar = document.getElementById('btnEliminar');
let llistaLlibres = document.getElementById('llibreria');
let llibreria = [];
let dbLlibres = [];
let connectionTime = 500;
let prestec = 0;
let disponible = 0;

window.onload = function() {
    obtenirLlibres();
    checkConnection();
}

//Formulari per afegir llibre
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


async function obtenirLlibres(){ //READ
    try{
        
        let resposta = await fetch(URL);

        if(!resposta.ok){
            throw new Error(`No s'han trobat llibres a la biblioteca.`);
        }

        let dbLlibres = await resposta.json();
        
        await renderitzarLlista(dbLlibres);
            
        

    }catch(error){
        console.log(`Error en la càrrega: `, error.message);
    }
}

async function crearLlibre(llibre) { //CREATE
  try {
    const resposta = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(llibre),
    });
    if (!resposta.ok) {
        checkConnection();
        throw new Error(`Error HTTP: ${resposta.status}`);
    }
        
    dbLlibres = await resposta.json();

    await renderitzarLlista(dbLlibres);

  } catch (error) {
    console.error('Error en crear llibre:', error);
    throw error;
  }
}

async function eliminarLlibre(id) { //DELETE
    try{
        const resposta = await fetch(`${URL}/${id}`,{
            method: 'DELETE'
        });
         
        if(!resposta.ok){
            checkConnection();
            throw new Error(`Error HTTP: ${resposta.status}`);
        }

        console.log("llibre eliminat amb IBAN: ", id );

        await renderitzarLlista();

    } catch (err) {
        console.error('No s\'ha pogut eliminar el llibre:', err);
    }
}


async function canviarDisponibilitat(id){ //UPDATE
    try{
        let resllibres = await fetch(URL);
        
        if (!resllibres.ok) {
            checkConnection();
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
            checkConnection();
            throw new Error(`Error HTTP: ${resposta.status}`);
        }

        await renderitzarLlista();

    }catch(err){
        console.error('No s\'ha pogut veure la disponibilitat del llibre per: ', err);
    }
}

async function renderitzarLlista(llibres){ //visualitzar les dades
    //Borrar la llista actual renderitzada i variable
    prestec = 0;
    disponible = 0;
    llistaLlibres.innerHTML = "";
    llibreria = [];
    //Creació de cada llibre a a llista
    for(let llibre of llibres){
        let li = document.createElement('li');
        li.classList.add('card');
        llibre.available === 0 ? li.classList.add('noDisponible') : "";
        li.innerHTML = `
            <div id="card_${llibre.id}"class="d-flex justify-content-between align-items-center gap-3  ">

                <div>
                    <b>ISBN:</b> ${llibre.isbn}
                    <p class="mb-0 ${llibre.available === 0 ? "text-decoration-line-through" : ""}">
                        <b>Títol:</b> 
                            ${llibre.title}</p>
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
        //posant a la variable per si es necessita (dubtava si fer-ho)            
        llibre = {
            'isbn': llibre.isbn,    
            'titol': llibre.title,
            'disponible': llibre.available,
        };

        llibre.available === 0 ? prestec++ : disponible++;
        llibreria.push(llibre);
    }
    document.getElementById('totals').innerHTML = 
            `<b>Llibres totals: </b> ${llibreria.length}
            <br><b>Llibres en préstec: </b> ${prestec}
            <br><b>Llibres disponibles: </b> ${disponible}`

    console.log(llibreria);
}

async function checkConnection() {

    let missatge = document.getElementById('missatge');
    let totals = document.getElementById('totals');
    try {
        const resposta = await fetch(URL);

        if (resposta.ok) {
            console.log('Connexió OK');
            missatge.style.display ="none";
            totals.style.display = "block";
            btnAfegir.disabled = false;
        } else {
            console.log('Servidor no disponible');
            llistaLlibres.innerHTML = "";
            llibreria = [];
            missatge.style.display = "block";
            totals.style.display = "none";
            btnAfegir.disabled = true;
        }

    } catch (error) {
        console.log('Sense connexió');
        llistaLlibres.innerHTML = "";
        llibreria = [];
        missatge.style.display = "block";
        totals.style.display = "none";
        btnAfegir.disabled = true;
    } finally {
        setTimeout(checkConnection, connectionTime);
    }
}