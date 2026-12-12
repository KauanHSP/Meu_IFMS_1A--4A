const readline = require("readline-sync")

let numero = parseInt(readline.question("quantos alunos temos? "))

for(let x = 1; x<= numero; x++){
    let nome = readline.question("nome do aluno: ")
    let quantas_notas = parseInt(readline.question("quantas notas ele tem? 1;2;3 ou 4 "))
    if(quantas_notas == 1){
        console.log(`${nome} está reprovado`)
    }
    else if(quantas_notas == 2){
        let pnoma = parseInt(readline.question("qual a primeira nota dele?"))
        let snoma = parseInt(readline.question("qual a segunda nota dele?"))

        if((pnoma+snoma)/2 >= 6){
            console.log(`${nome} está aprovado com media ${(pnoma+snoma)/2}`)
        }
        else{
            console.log(`${nome} está reprovado`)
        }
    }
    else if(quantas_notas == 3){
        let pnoma = parseInt(readline.question("qual a primeira nota dele?"))
        let snoma = parseInt(readline.question("qual a segunda nota dele?"))
        let tnoma = parseInt(readline.question("qual a terceira nota dele?"))

        if(((pnoma+snoma)/2) + tnoma >= 6){
            console.log(`${nome} está aprovado com media ${((pnoma+snoma)/2)+tnoma}`)
        }
        else{
            console.log(`${nome} está reprovado`)
        }
    }
    else{
        let pnoma = parseInt(readline.question("qual a primeira nota dele?"))
        let snoma = parseInt(readline.question("qual a segunda nota dele?"))
        let tnoma = parseInt(readline.question("qual a terceira nota dele?"))
        let qnoma = parseInt(readline.question("qual a quarta nota dele?"))

        if(qnoma>pnoma){
            pnoma = qnoma
        }
        else if(qnoma>snoma){
            snoma = qnoma
        }
        
        if(((pnoma+snoma)/2) + tnoma >= 6){
            console.log(`${nome} está aprovado com media ${((pnoma+snoma)/2)+tnoma}`)
        }
        else{
            console.log(`${nome} está reprovado`)
        }

    }
}