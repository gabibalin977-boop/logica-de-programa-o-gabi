import leia from 'readline-sync'

var totalEleitores = leia.questionInt("INFORME O TOTAL DE ELEITORES DA CIDADE: ");
var totalBrancos = leia.questionInt("INFORME A QTD DE VOTOS BRANCOS: ");
var totalNulos = leia.questionInt("INFORME A QTD DE VOTOS NULOS:  ");
var totalValidos = leia.questionInt("INFORME A QTD DE VOTOS VALIDOS:  ");

//PROCESSAMENTO
var percentualBrancos = (totalBrancos / totalEleitores) * 100;
var percentualNulos = (totalNulos / totalEleitores) * 100
var perentualValidos = (totalValidos / totalEleitores) * 100 

//SAIDA
console.log("percentual de votos brancos: " + percentualBrancos.toFIxed(2) + "%")
console.log("percentual de votos nulos: " + percentualNulos.toFIxed(2) + "%")
console.log("percentual de votos validos: " + percentualValidos.toFIxed(2) + "%")
