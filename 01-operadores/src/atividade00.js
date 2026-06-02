import leia from 'readline-sync'

var horas = leia.questionInt("QUANTAS HORAS? : ")

//PROCESSAMENTO
var minutos = horas * 60
var segundos = horas * 3600

//SAIDA
console.log("A QUANTIDADE DE MINUTOS E :" + minutos);
console.log("QUANTIDADE DE SEGUNDOS E : " + segundos);
