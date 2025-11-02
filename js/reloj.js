const mostrarReloj = () => { //funcion flecha
let fecha = new Date();
let hs = fechaHora(fecha.getHours()); //se agrega fechaHora con hoisting
let min = fechaHora(fecha.getMinutes());
let seg= fechaHora(fecha.getSeconds());
document.getElementById('hora').innerHTML = `${hs}: ${min}: ${seg}`; //mostrar la hora en el id hora

//obtener meses y dias
const meses = ['Enero', 'Febrero', 'Marzo','Abril','Mayo','Junio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const dias = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes'];
let diaSemana = dias[fecha.getDay()]; //obtener dia en el digito 0,1,2 etc.. regresa valor numerico
let dia = fecha.getDate(); //regresa el dia en valor numerico
let mes = meses[fecha.getMonth()]; //regresa valor numerico
let año = fecha.getFullYear();
let fechaTexto = `${diaSemana}, ${dia} de ${mes}, ${año}`;

document.getElementById('fecha').innerHTML = fechaTexto;
document.getElementById('contenedor').classList.toggle('animar') //funciona como interruptor de la clase animar
}
//agregar 0
const fechaHora = (hora) => {
    if(hora < 10){
        hora = '0' + hora
    }
    return hora;
}

//llama la funcion mostrarreloj cada 1 seg
setInterval(mostrarReloj, 1000);