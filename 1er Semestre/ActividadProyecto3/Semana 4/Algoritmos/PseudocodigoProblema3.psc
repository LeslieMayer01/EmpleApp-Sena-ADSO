Algoritmo PromedioNotas
	Definir nota, suma, promedio Como Real
	Definir i Como Entero
	suma <- 0
	Para i<-1 Hasta 5 Con Paso 1 Hacer
		Escribir 'Digite la nota ', i, ':'
		Leer nota
		suma <- suma+nota
	FinPara
	promedio <- suma/5
	Escribir 'El promedio es: ', promedio
	Si promedio>=3 Entonces
		Escribir 'El estudiante aprobó'
	SiNo
		Escribir 'El estudiante reprobó'
	FinSi
FinAlgoritmo
