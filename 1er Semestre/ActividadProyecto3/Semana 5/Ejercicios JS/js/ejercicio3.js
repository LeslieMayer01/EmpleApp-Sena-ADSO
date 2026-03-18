function mezclarVectores(){

var vector1 = [];
var vector2 = [];
var resultado = [];

var i = 0;

// INGRESO DEL PRIMER VECTOR

while(i < 5){

var numero = prompt("Ingrese un número entero para el vector 1");

numero = Number(numero);

if(!Number.isInteger(numero)){

alert("Debe ingresar un número entero");

}else{

if(i == 0){

vector1.push(numero);
i++;

}else{

if(numero > vector1[i-1]){

vector1.push(numero);
i++;

}else{

alert("El número debe ser mayor que el anterior");

}

}

}

}


// INGRESO DEL SEGUNDO VECTOR

i = 0;

while(i < 5){

var numero = prompt("Ingrese un número entero para el vector 2");

numero = Number(numero);

if(!Number.isInteger(numero)){

alert("Debe ingresar un número entero");

}else{

if(i == 0){

vector2.push(numero);
i++;

}else{

if(numero > vector2[i-1]){

vector2.push(numero);
i++;

}else{

alert("El número debe ser mayor que el anterior");

}

}

}

}


// UNIR VECTORES

for(var j = 0; j < vector1.length; j++){

resultado.push(vector1[j]);

}

for(var j = 0; j < vector2.length; j++){

resultado.push(vector2[j]);

}


// ORDENAR VECTOR

resultado.sort(function(a,b){
return a-b;
});


// MOSTRAR RESULTADO

alert("Vector final ordenado: " + resultado);

}