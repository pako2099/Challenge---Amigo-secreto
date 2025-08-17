// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

// agregarAmigo
function agregarAmigo() {
    // almacena el nombre de los amigos en un arreglo
    let nombreAmigoSecreto = document.getElementById('amigo').value;
    if (nombreAmigoSecreto == "") {
        alert("Por favor, inserte un nombre.");
    } else {
        amigos.push(nombreAmigoSecreto);

        console.log(nombreAmigoSecreto);
        console.log(amigos);

        let caja = document.querySelector('#amigo').value = "";

        arregloAmigosHTML();
        return;
    }
}

function agregarTextoElemento(elemento, texto){   
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = "";
    elementoHTML.innerHTML = texto;
}

function arregloAmigosHTML(){
    nombreAmigoSecreto = document.getElementById('listaAmigos');
    nombreAmigoSecreto.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        let nuevoItem = document.createElement('li');
        nuevoItem.innerHTML = "";
        nuevoItem.textContent = amigos[i];
        nombreAmigoSecreto.appendChild(nuevoItem);
    }
}

function sortearAmigo(){
    if (amigos != 0) {
        let totalAmigos = amigos.length;
        let amigoSecreto = (Math.floor(Math.random()*totalAmigos)+1)-1;
        nombreAmigoSecreto.innerHTML = "";
        agregarTextoElemento('#resultado', `El amigo sorteado es: ${amigos[amigoSecreto]}`);
    } else {
        alert("No se ha ingresado ningún amigo.");
    }
}
