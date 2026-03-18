Algoritmo ContarPositivos
	Definir num, i, positivos Como Entero
	positivos <- 0
	Para i<-1 Hasta 10 Hacer
		Escribir 'Digite el número ', i, ':'
		Leer num
		Si num>0 Entonces
			positivos <- positivos+1
		FinSi
	FinPara
	Escribir 'Cantidad de números positivos: ', positivos
FinAlgoritmo
