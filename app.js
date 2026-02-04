/***********************************************************************
  * Objetivo: Calculadora de juros composto 
  * data: 04/02/2026
  * Autor: Allan de Sousa Almeida
  * Versão: 1.0
 ***********************************************************************/

//Import da Biblioteca
const readline = require("readline");

//Cria o objeto para entrada de dados
const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
entradaDeDados.question(`digite seu nome :`, function (nome) {
    //Variavel local recebe o nome do Cliente que foi digitado
    let Clientenome = nome;
    //Variavel local recebe valor da compra
    entradaDeDados.question(`digite o valor total da compra: `, function (valor) {
        let valorCompra = valor
        //Variavel local recebe o valor da taxa
        entradaDeDados.question(`digite o valor da taxa de juros: `, function (juros) {
            let taxaDeJuros = juros
            //Variavel local recebe o número de parcelas
            entradaDeDados.question(`Vai pagar em quantas vezes?: `, function (parcelas) {
                let TotalDeParcelas = parcelas

                let taxaConvertida = (taxaDeJuros/100)
                let valorCalculado = (valorCompra *(1+taxaConvertida)**TotalDeParcelas)
                
                console.log(valorCalculado.toFixed(2))



            })//fecha o total de parcelas
        })//fecha a taxa de juros
    })//fecha o valor de compra
})//fecha a entrada de dados