const readline = require("readline-sync")
//variaveis do nosso codigo
let acesso = 0
let saldo1 = 0
let saldo2 = 0
let comandos = 0
let operacao = 0
let extrato1 = []
let extrato2 = []
let conta = 0
//esse primeiro laço de repetição serve para o usuario sair de uma e entrar em outra conta
while( acesso != 2 ){
    //a primeira pergunta decide se é na conta 1 ou na conta 2 que serão realizadas as operações
    conta = readline.question("\nQual conta quer acessar?\n1:conta 1\n2:conta 2\n")
    //esse primeiro if separa as duas contas
    if(conta == 1){
        //este while se repete até que o usuário saia do sistema
        while( comandos != 6 ){
            //determina o que o usuário quer
            comandos = parseInt(readline.question("\nO que quer fazer?\n1:deposito\n2:saque\n3:ver extrato\n4:ver saldo\n5:fazer transferencia\n6:sair\n"))
            //depósito
            if( comandos == 1 ){
                operacao = parseFloat(readline.question("\nQual quantia quer depositar?\n"))
                console.log("\nValor depositado!")
                saldo1 += operacao
                extrato1.push(operacao.toFixed(2))
            }
            //saque
            else if( comandos == 2 ){
                operacao = parseFloat(readline.question("\nQual quantia quer sacar?\n"))
                console.log("\nSaque concluído!")
                saldo1 -= operacao
                operacao = operacao * -1
                extrato1.push(operacao.toFixed(2))      
            }
            //ver o extrato usando for
            else if( comandos == 3 ){
                if (extrato1.length == 0) {
                        console.log("\nVocê não realizou nenhuma operação ainda!")
                    } 
                for(let i = 0; i < extrato1.length; i++ ){
                    console.log(`\n${extrato1[i]}`)
                    if(i == extrato1.length - 1 & i != 0 ){
                        console.log()
                    }
                }
            }
            //ver o saldo
            else if( comandos == 4 ){
                console.log(`\nSeu saldo atual é R$${saldo1.toFixed(2)} reais`)
            }
            //transferencia para a outra conta
            else if( comandos == 5 ){
                operacao = parseFloat(readline.question("\nQual quantia quer transferir para a conta 2?\n"))
                console.log("\nTranferência concluída!")
                saldo1 -= operacao
                saldo2 += operacao
                extrato1.push(`Foram transferidos R$${operacao.toFixed(2)} reais para a conta 2 `)
                extrato2.push(`foram recebidos R$${operacao.toFixed(2)} reais vindo da conta 1 `)   
            }
            //else para não quebrar o sitema, ele entra e já sai de volta para a primeira pergunta do while
            else{
                break
            }
        }
        //reseta as variaveis (tive dor de cabeça por esquecer isso ＞﹏＜ )
        comandos = 0
        conta = 0
    }
    //a outra opção para aquele primeiro if
    else if(conta == 2){
        while( comandos != 6 ){
        //mesmo codígo só que com as variaveis diferentes
            comandos = parseInt(readline.question("\nO que quer fazer?\n1: deposito\n2: saque\n3: ver extrato\n4: ver saldo\n5: fazer transferencia\n6: sair\n"))
            if( comandos == 1 ){
                operacao = parseFloat(readline.question("\nQual quantia quer depositar?\n"))
                console.log("\nValor depositado")
                saldo2 += operacao
                extrato2.push(operacao.toFixed(2))
            }
            else if( comandos == 2 ){
                 operacao = parseFloat(readline.question("\nQual quantia quer sacar?\n"))
                 console.log("\nSaque concluído")
                 saldo2 -= operacao
                 operacao = operacao * -1
                 extrato2.push(operacao.toFixed(2))        
            }
            else if( comandos == 3 ){
                if (extrato2.length == 0) {
                        console.log("\nVocê não realizou nenhuma operação ainda!")
                } 
                for(let i = 0; i < extrato2.length; i++ ){             
                     console.log(`\n${extrato2[i]}`)
                     if(i == extrato1.length - 1 & i != 0 ){
                        console.log()
                     } 
                }
            }
            else if( comandos == 4 ){
                console.log(`\nSeu saldo atual é R$${saldo2.toFixed(2)} reais`)
            }
            else if( comandos == 5 ){
                operacao = parseFloat(readline.question("\nQual quantia quer transferir para a conta 1?\n"))
                console.log("\nTransferência concluída")
                saldo2 -= operacao
                saldo1 += operacao
                extrato2.push(`Foram transferidos R$${operacao.toFixed(2)} reais para a conta 1`)
                extrato1.push(`foram recebidos R$${operacao.toFixed(2)} reais vindo da conta 2 `)
            }
            else{
                break
            }
        }
       comandos = 0
       conta = 0 
    }
    //else para não quebrar o codigo
    else{
        break
    }
    //pergunta se o usuario quer voltar para acessar outra conta
    acesso = readline.question("\nQuer acessar a outra conta?\n1: sim\n2: nao\n")
}
//fim do codigo (a pessoa apertou para sair)
console.log("\nSaindo...\n")
