import leia from 'readline-sync'

var numero = leia.questionInt("FALA UM NUMERO AGORA SEU ESTUPIDO :")

//PROCESSAMENTO
var dobro = numero * 2
var triplo = numero * 3

//SAIDA 
console.log("O DOBRO DESSE NUMERO E: " + dobro )
console.log("O TRIPLO DESSE NUMERO E: " + triplo)