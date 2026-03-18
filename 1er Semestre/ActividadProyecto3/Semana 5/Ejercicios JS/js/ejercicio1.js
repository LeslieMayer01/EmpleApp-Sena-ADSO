function calcularFigura(){

var opcion = prompt(
"¿De qué figura desea calcular el área y perímetro?\n" +
"1. Triángulo\n" +
"2. Rectángulo\n" +
"3. Cuadrado\n" +
"4. Círculo"
);

if(opcion == 1){

var base = prompt("Ingrese la base del triángulo");
var altura = prompt("Ingrese la altura del triángulo");
var lado1 = prompt("Ingrese el primer lado");
var lado2 = prompt("Ingrese el segundo lado");
var lado3 = prompt("Ingrese el tercer lado");

base = Number(base);
altura = Number(altura);
lado1 = Number(lado1);
lado2 = Number(lado2);
lado3 = Number(lado3);

var area = (base * altura) / 2;
var perimetro = lado1 + lado2 + lado3;

alert(
"Triángulo\n" +
"Área: " + area +
"\nPerímetro: " + perimetro
);

}

else if(opcion == 2){

var base = prompt("Ingrese la base del rectángulo");
var altura = prompt("Ingrese la altura del rectángulo");

base = Number(base);
altura = Number(altura);

var area = base * altura;
var perimetro = 2 * (base + altura);

alert(
"Rectángulo\n" +
"Área: " + area +
"\nPerímetro: " + perimetro
);

}

else if(opcion == 3){

var lado = prompt("Ingrese el lado del cuadrado");

lado = Number(lado);

var area = lado * lado;
var perimetro = lado * 4;

alert(
"Cuadrado\n" +
"Área: " + area +
"\nPerímetro: " + perimetro
);

}

else if(opcion == 4){

var radio = prompt("Ingrese el radio del círculo");

radio = Number(radio);

var area = Math.PI * radio * radio;
var perimetro = 2 * Math.PI * radio;

alert(
"Círculo\n" +
"Área: " + area +
"\nPerímetro: " + perimetro
);

}

else{

alert("Opción no válida");

}

}