var personas = [];

function registroPersonas(){

var nombre = prompt("Ingrese el nombre");
var cedula = prompt("Ingrese la cédula");
var correo = prompt("Ingrese el correo");
var ciudad = prompt("Ingrese la ciudad");

var persona = {
nombre: nombre,
cedula: cedula,
correo: correo,
ciudad: ciudad
};

personas.push(persona);

alert("Persona guardada correctamente");

}


function mostrarPersonas(){

if(personas.length == 0){

alert("No hay personas registradas");
return;

}

var texto = "";

for(var i = 0; i < personas.length; i++){

texto = texto +
"Nombre: " + personas[i].nombre +
"\nCédula: " + personas[i].cedula +
"\nCorreo: " + personas[i].correo +
"\nCiudad: " + personas[i].ciudad +
"\n--------------------\n";

}

alert(texto);

}