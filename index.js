let eleccion1 = 0
let eleccion2 = 0



const piedra1 = document.getElementById("p1-piedra");
const papel1 = document.getElementById("p1-papel");
const tijeras1 = document.getElementById("p1-tijeras");

const piedra2 = document.getElementById("p2-piedra");
const papel2 = document.getElementById("p2-papel");
const tijeras2 = document.getElementById("p2-tijeras");



function verificarCombinacion() {

//elecciones del jugador 1
    if (eleccion1 == 1 && eleccion2 == 3) {
        document.getElementById("h2").innerText = "Player 1 wins!"
        eleccion1 = 0
        eleccion2 = 0
    } 
    else if (eleccion1 == 2 && eleccion2 == 1) {
        document.getElementById("h2").innerText = "Player 1 wins!"
        eleccion1 = 0
        eleccion2 = 0
    }
    else if (eleccion1 == 3 && eleccion2 == 2) {
        document.getElementById("h2").innerText = "Player 1 wins!"
        eleccion1 = 0
        eleccion2 = 0
    }

//elecciones del jugador 2
    
    else if (eleccion2 == 1 && eleccion1 == 3) {
        document.getElementById("h2").innerText = "Player 2 wins!"
        eleccion1 = 0
        eleccion2 = 0
    }
    else if (eleccion2 == 2 && eleccion1 == 1) {
        document.getElementById("h2").innerText = "Player 2 wins!"
        eleccion1 = 0
        eleccion2 = 0
    }
    else if (eleccion2 == 3 && eleccion1 == 2) {
        document.getElementById("h2").innerText = "Player 2 wins!"
        eleccion1 = 0
        eleccion2 = 0
    }
    else if (eleccion1 == eleccion2) {
        document.getElementById("h2").innerText = "Tie!"
        eleccion1 = 0
        eleccion2 = 0
    }
    else {
        document.getElementById("h2").innerText = "Choose your move:"

    }

}

piedra1.addEventListener('click', () => {
    eleccion1 = 1
    verificarCombinacion();
});

papel1.addEventListener('click', () => {
    eleccion1 = 2
    verificarCombinacion();
});

tijeras1.addEventListener('click', () => {
    eleccion1 = 3
    verificarCombinacion();
});

piedra2.addEventListener('click', () => {
    eleccion2 = 1
    verificarCombinacion();
});

papel2.addEventListener('click', () => {
    eleccion2 = 2
    verificarCombinacion();
});

tijeras2.addEventListener('click', () => {
    eleccion2 = 3
    verificarCombinacion();
});