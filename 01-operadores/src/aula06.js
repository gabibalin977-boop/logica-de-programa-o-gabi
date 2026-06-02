import leia from 'readline-sync' ;

var number = leia.questionInt ("digite um numero: ");

// PROCESSAMENTO
var antecessor = number - 1;

// SAIDA
console.log("numero antecessor e : " + antecessor)
