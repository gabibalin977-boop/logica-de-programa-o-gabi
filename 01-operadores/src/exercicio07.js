import leia from "readline-sync"

var altura = leia.questionFloat('DIGITE A ALTURA DO RETANGULO: ');
var largura = leia.questionFloat('DIGITE A LARGURA DO RETANGULO: ');

//PROCESSAMENTO
var area = altura * largura;

//SAIDA
console.log("A AREA DO RETANGULO E: " + area.toFixed(2)); 