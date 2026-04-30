import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

function generarCarta () {
  //write your code here
  const pinta = document.querySelectorAll('.pinta')
  const numero = document.querySelector('#num')

  const pintas = ["♦", "♥", "♠", "♣"]
  let pintaAleatoria = pintas[Math.floor(Math.random() * pintas.length)]

  const cartas = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]
  let numeroAleatorio = cartas[Math.floor(Math.random() * cartas.length)]

  numero.innerText = numeroAleatorio

  pinta.forEach(elem => {
    if (pintaAleatoria === "♦" || pintaAleatoria === "♥") {
      elem.style.color = "red"
    } else{elem.style.color = "black"}
    elem.innerText = pintaAleatoria
  })
};

window.onload = generarCarta;

const button = document.querySelector('.btn')
button.addEventListener('click', generarCarta)