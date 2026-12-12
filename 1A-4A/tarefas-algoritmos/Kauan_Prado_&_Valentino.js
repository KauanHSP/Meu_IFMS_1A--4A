const readline = require("readline-sync")
let acesso = 0
let comandos = 0 
let escolha = 0 
let operacao = 0 
let conta1={     
        saldo:0,
        extrato:[],
        nome:"conta numero 1"
}
let conta2={
        saldo:0,
        extrato:[],
        nome:"conta numero 2"
}
function deposito(valor, conta){
    conta.saldo += valor
    conta.extrato.push(valor.toFixed(2))
}
function saque(valor, conta){
    conta.saldo -= valor
    conta.extrato.push("-" + valor.toFixed(2))
}
function VerExtrato(conta){
    if (conta.extrato.length == 0){ 
        console.log("\nVocê não realizou nenhuma operação ainda!")
    }
    for( let i = 0; i < conta.extrato.length; i++){
        console.log(`\n${conta1.extrato[i]}`)
        if(i == conta1.extrato.length - 1 & i != 0 ){
            console.log()
        } 
    }
}
function tranferir(valor,contaDOADORA, contaRECEBEDORA){
    contaDOADORA.saldo -= valor
    contaDOADORA.extrato.push("R$" + valor.toFixed(2) + " transferidos para a " + contaRECEBEDORA.nome)
    contaRECEBEDORA.saldo += valor
    contaRECEBEDORA.extrato.push("R$" + valor.toFixed(2) + " recebidos da " + contaDOADORA.nome)
}
do{
    escolha = readline.question("\nQual conta quer acessar?\n1:conta 1\n2:conta 2\n")
    if (escolha == 1) {
        while(comandos != 6){
            comandos = parseInt(readline.question("\nO que quer fazer?\n1:deposito\n2:saque\n3:ver extrato\n4:ver saldo\n5:fazer transferencia\n6:sair\n"))
            if (comandos == 1) {
                operacao = parseFloat(readline.question("\nQual quantia quer depositar?\n"))
                deposito( operacao , conta1)
            }
            else if (comandos == 2) {
                operacao = parseFloat(readline.question("\nQual quantia quer sacar?\n"))
                saque(operacao, conta1)
            }
            else if (comandos == 3) {
                VerExtrato(conta1)
            }
            else if (comandos == 4){
                console.log(`\nSeu saldo atual é R$${conta1.saldo.toFixed(2)} reais`)
            }
            else if (comandos == 5){
                operacao = parseFloat(readline.question("\nQual quantia quer tranferir?\n"))
                tranferir(operacao,conta1,conta2)
            }
            else{
                break
            }
        }
        comandos = 0 
    }else if(escolha == 2){
        while(comandos != 6){
            comandos = parseInt(readline.question("\nO que quer fazer?\n1:deposito\n2:saque\n3:ver extrato\n4:ver saldo\n5:fazer transferencia\n6:sair\n"))
            if (comandos == 1) {
                operacao = parseFloat(readline.question("\nQual quantia quer depositar?\n"))
                deposito( operacao , conta2)
            }else if (comandos == 2) {
                operacao = parseFloat(readline.question("\nQual quantia quer sacar?\n"))
                saque(operacao, conta2)
            }else if (comandos == 3) {
                VerExtrato(conta2)
            }else if (comandos == 4){
                console.log(`\nSeu saldo atual é R$${conta2.saldo.toFixed(2)} reais`)
            }else if (comandos == 5){
                operacao = parseFloat(readline.question("\nQual quantia quer tranferir?\n"))
                tranferir(operacao,conta2,conta1)
            }else{
                break
            }
        }
        comandos = 0
    }else{
        //nada
    }
    acesso = readline.question("\nQuer acessar a outra conta?\n1: sim\n2: nao\n")

}while(acesso != 2)