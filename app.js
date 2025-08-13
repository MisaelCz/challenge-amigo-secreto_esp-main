// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar -
// la lógica para resolver el problema.

//Variables. Las coloco aqui porque si lo hago adentro estaria creando variables nuevas constantemente, y por ende no guardarian los datos que necesito.
let cajaDeTexto = document.querySelector("#amigo");
let guardaNombres = [];
let listaDeAmigos = document.querySelector("#listaAmigos");
let resultado = document.querySelector("#resultado");


//Esta funcion esta en el elementoHTML "Buttom", el cual ejecuta cada vez que hacemos click en el.
function agregarAmigo() {
    
    //Condicion inicial para verificar si la caja de texto esta vacia o no, porque si lo esta este no debe guardar datos vacios.
    if (cajaDeTexto.value != "") {
        //Aqui creamos una variable para facilitar el envio de los datos al array y IMPORTANTE: Tomar el ".value" que corresponde al texto del elemento.
        let nombre = cajaDeTexto.value;

        //Aqui agregamos al array los elementos que fueron puesto en la caja de texto.
        guardaNombres.push(nombre);
        console.log(guardaNombres);

        //Mostrar los amigos que vamos añadiendo al Array en una lista UL HTML. 
        listaDeAmigos.innerHTML = "Tu lista de amigos es: " + guardaNombres;

        // Limpiamos la caja de texto.
        cajaDeTexto.value = "";
        return;
    }
    else {
        alert("Introduzca un nombre para iniciar el juego")
    } 
}


function sortearAmigo() {
    //Crear una variable que me seleccione el numeor total de elementos en el arreglo
    let random = Math.floor(Math.random() * guardaNombres.length);
    //Insertar el texto junto con el ganador del juego.
    resultado.innerHTML = "TU AMIGO SECRETO ES: "+guardaNombres[random];
    return random;
    
}