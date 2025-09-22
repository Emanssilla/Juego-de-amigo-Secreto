//Sorteo de amigo secreto se colocan hasta 6 nombres a la lista y aleatoriamente sale un nombre de amigo ganador.
let amigos = [];


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}


function agregarAmigo() {
    let valorUsuario = document.getElementById('intentoUsuario').value.trim();

    if (valorUsuario === "") {
        alert("Por favor ingresa un nombre válido.");
        return;
    }

    if (amigos.length >= 6) {
        alert("Ya no se pueden agregar más de 6 nombres.");
        return;
    }

    amigos.push(valorUsuario);

    
    let lista = document.getElementById("listaAmigos");
    let nombre = document.createElement("li");
    nombre.textContent = valorUsuario;
    lista.appendChild(nombre);

    limpiarCaja();
}


function limpiarCaja() {
    document.querySelector('#intentoUsuario').value = '';
}


function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Primero agrega al menos un amigo.");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSecreto = amigos[indiceAleatorio];

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `¡El ganador es ${amigoSecreto}!`;
}


function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del Amigo Secreto');
    asignarTextoElemento('p', 'Coloque el nombre de sus amigos');
}

condicionesIniciales();