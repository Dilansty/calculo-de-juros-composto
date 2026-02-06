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
//Variavel local recebe o nome do Cliente que foi digitado
entradaDeDados.question('digite seu nome :', function (nome) {
    let clienteNome = nome

    //Variável para atribuir erros
    var MensagemDeErro

    //condicionais dos erros de digitação do nome
    if (clienteNome == '') {
        console.log("Por favor, Não deixar campos em branco")
        entradaDeDados.close()

    }
    else if (!isNaN(clienteNome)) {
        console.log("Por favor, inserir um nome válido")
        entradaDeDados.close()
    }


    //Variavel local recebe valor da compra
    entradaDeDados.question(`digite o valor total da compra: `, function (valor) {
        let valorCompra = valor

        //condicionais dos erros de digitação do valor
        if (valorCompra == '') {
            console.log("Por favor, Não deixar campos em branco")
            entradaDeDados.close()
        }
        else if (isNaN(valorCompra)) {
            console.log("Por favor, inserir um valor válido")
            entradaDeDados.close()
        }


        //Variavel local recebe o valor da taxa
        entradaDeDados.question(`digite o valor da taxa de juros: `, function (juros) {
            let taxaDeJuros = juros

            //condicionais dos erros de digitação do juros
            if (taxaDeJuros == '') {
                console.log("Por favor, inserir valor do juros")
                entradaDeDados.close()
            }
            else if (isNaN(taxaDeJuros)) {
                console.log("Por favor, inserir um valor válido")
                entradaDeDados.close()
            }

            //função para selecionar as parcelas anuais ou mensais
            entradaDeDados.question(`selecione o metodo de parcelas [1] anos [2] meses: `, function (anualMensal) {
                let selecaoAnualMensal = anualMensal

                //condicional para selecionar as parcelas anuais
                if (selecaoAnualMensal == "1") {
                    entradaDeDados.question(`Vai pagar em quantos anos?: `, function (parcelas) {
                        //Variavel local recebe o número de parcelas
                        let totalDeParcelas = parcelas

                        totalDeParcelas = (Number(parcelas) * 12)

                        //condicionais dos erros de digitação do juros
                        if (totalDeParcelas == '') {
                            console.log("Por favor, inserir valor do juros")
                            entradaDeDados.close()
                        }
                        else if (isNaN(totalDeParcelas)) {
                            console.log("Por favor, inserir um valor válido")
                            entradaDeDados.close()
                        }


                        //Variaveis para calcular taxa de juros e seus por menores
                        let taxaConvertida = (taxaDeJuros / 100)
                        let valorCalculado = (valorCompra * (1 + taxaConvertida) ** totalDeParcelas)
                        let taxaFinal = (valorCalculado - valor)


                        //Resolução final do programa
                        console.log(
                            `                                       ******************* [VAREGISTA REGO] *******************
                                    Muito obrigado por realizar a sua compra conosco Sr(a) ${clienteNome}.
                                 A compra do produto lampada de plasma, tem um valor de: R$${valorCompra}.
                                 A sua compra será parcelada em ${totalDeParcelas}x vezes e o Sr(a) pagará: R$${valorCalculado.toFixed(2)}.
                                     O acréscimo realizado ao valor de: R$${valorCompra} será de R$${taxaFinal.toFixed(2)}
                                    
                                           Muito obrigado por escolher a [VAREGISTA REGO].
                                      *******************************************************`)


                    })
                }
                //condicional para selecionar as parcelas mensais
                else if (selecaoAnualMensal == "2") {
                    entradaDeDados.question(`Vai pagar em quantos meses?: `, function (parcelas) {
                        let totalDeParcelas = parcelas

                        //condicionais dos erros de digitação do juros
                        if (totalDeParcelas == '') {
                            console.log("Por favor, inserir valor do juros")
                            entradaDeDados.close()
                        }
                        else if (isNaN(totalDeParcelas)) {
                            console.log("Por favor, inserir um valor válido")
                            entradaDeDados.close()
                        }
                        //Variaveis para calcular taxa de juros e seus por menores
                        let taxaConvertida = (taxaDeJuros / 100)
                        let valorCalculado = (valorCompra * (1 + taxaConvertida) ** totalDeParcelas)
                        let taxaFinal = (valorCalculado - valor)


                        //Resolução final do programa
                        console.log(
                            `                                       ******************* [VAREGISTA REGO] *******************
                                    Muito obrigado por realizar a sua compra conosco Sr(a) ${clienteNome}.
                                 A compra do produto lampada de plasma, tem um valor de: R$${valorCompra}.
                                A sua compra será parcelada em ${totalDeParcelas}x vezes e o Sr(a) pagará: R$${valorCalculado.toFixed(2)}.
                                     O acréscimo realizado ao valor de: R$${valorCompra} será de R$${taxaFinal.toFixed(2)}
                                    
                                           Muito obrigado por escolher a [VAREGISTA REGO].
                                      *******************************************************`)


                    })
                }
                //Problema na seleção de parcelas anuais ou mensais
                else if (selecaoAnualMensal < 1 || selecaoAnualMensal > 2) {
                    console.log('insira um valor válido!')
                    entradaDeDados.close()
                }
               







            })//fecha o total de parcelas
        })//fecha a taxa de juros
    })//fecha o valor de compra
})//fecha a entrada de dados

