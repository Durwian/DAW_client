
let fons = document.querySelector('body');
let finestres = document.getElementsByClassName('window');
let cupula = document.getElementById('cupola-group');

for(let finestra of finestres){
    finestra.addEventListener('mouseenter',() => {
        finestra.classList.add('lit');
    }); 
    finestra.addEventListener('mouseleave',()=>{
        finestra.classList.remove('lit')
    })
};

cupula.addEventListener('mouseenter',()=>{
    finestres[0].classList.add('lit');
    finestres[1].classList.add('lit');
    finestres[2].classList.add('lit');
})

cupula.addEventListener('mouseleave',()=>{
    finestres[0].classList.remove('lit');
    finestres[1].classList.remove('lit');
    finestres[2].classList.remove('lit');
})

document.addEventListener('keydown',(e) =>{
    if(e.key.toLowerCase() === 'n'){
        fons.classList.toggle('night-mode');
    }
})

