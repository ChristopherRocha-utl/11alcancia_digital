let saldoElemento = document.getElementById("saldo");
let historialElemento = document.getElementById("historial");
let withdrawInput = document.getElementById("withdrawInput");
let withdrawBtn = document.getElementById("withdrawBtn");




let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn5 = document.getElementById("btn5");
let btn10 = document.getElementById("btn10");
let btn20 = document.getElementById("btn20");
let btn50 = document.getElementById("btn50");
let btn100 = document.getElementById("btn100");
let btn200 = document.getElementById("btn200");
let btn500 = document.getElementById("btn500");




let saldo = Number(localStorage.getItem("saldo")) || 0;
let historial = JSON.parse(localStorage.getItem("historial")) || [];




actualizarVista();




function agregar(cantidad) {
saldo += cantidad;
historial.push({ tipo: "Ahorro", cantidad: cantidad });
guardarDatos();
actualizarVista();
}




function retirar() {
let cantidad = Number(withdrawInput.value);


if (cantidad <= 0) {
alert("Ingresa una cantidad válida");
return;
}


if (cantidad > saldo) {
alert("No hay suficiente saldo");
return;
}


saldo -= cantidad;
historial.push({ tipo: "Retiro", cantidad: cantidad });
guardarDatos();
actualizarVista();
withdrawInput.value = "";
}




function guardarDatos() {
localStorage.setItem("saldo", saldo);
localStorage.setItem("historial", JSON.stringify(historial));
}




function actualizarVista() {
saldoElemento.textContent = "$" + saldo;
historialElemento.innerHTML = "";


historial.forEach(mov => {
let li = document.createElement("li");
li.textContent = mov.tipo + ": $" + mov.cantidad;
historialElemento.appendChild(li);
});
}




btn2.onclick = () => agregar(2);
btn5.onclick = () => agregar(5);
btn10.onclick = () => agregar(10);
btn20.onclick = () => agregar(20);
btn50.onclick = () => agregar(50);
btn100.onclick = () => agregar(100);
btn200.onclick = () => agregar(200);
btn500.onclick = () => agregar(500);


withdrawBtn.onclick = retirar;
