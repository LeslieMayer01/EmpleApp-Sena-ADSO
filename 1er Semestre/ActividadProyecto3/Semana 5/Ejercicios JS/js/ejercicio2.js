function analizarEdades(){
 edades = [];

var menores = 0;
var mayores = 0;
var adultosMayores = 0;

var suma = 0;

var continuar = "si";

while (continuar == "si"){

var edad = prompt("Ingrese una edad entre 1 y 120");
edad = Number(edad);

if (edad >= 1 && edad <= 120){

edades.push(edad);

suma = suma + edad;

if (edad < 18){
menores++;
}else{
mayores++;
}

if (edad >= 60){
adultosMayores++;
}

}else{

alert("Edad inválida");

}

continuar = prompt("¿Desea ingresar otra edad? (si / no)");

}

if (edades.length > 0){

var menorEdad = edades[0];
var mayorEdad = edades[0];

for (var i = 0; i < edades.length; i++){

if (edades[i] < menorEdad){
menorEdad = edades[i];
}

if (edades[i] > mayorEdad){
mayorEdad = edades[i];
}

}

var promedio = suma / edades.length;

alert(
"Resultados:\n" +
"Menores de edad: " + menores +
"\nMayores de edad: " + mayores +
"\nAdultos mayores: " + adultosMayores +
"\nEdad mínima: " + menorEdad +
"\nEdad máxima: " + mayorEdad +
"\nPromedio: " + promedio
);

}else{

alert("No se ingresaron edades");

}


}