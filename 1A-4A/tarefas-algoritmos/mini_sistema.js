const readline = require("readline-sync")

let sistema = 0

while( sistema != "sair"){

    sistema = (readline.question("voce quer executar o programa? 1:primeiro programa 2:segundo programa sair:sair  "))

    if(sistema == 1){
        
        let quantidadeL = parseInt(readline.question("quantos livros temos?: "))
        
        let livro_r_f = 0
        let livro_r_r = 0
        let livro_b_f = 0
        let livro_b_r = 0
        let livro_g_f = 0
        let livro_g_r = 0
        
        let x = 1 
        
        while(x<=quantidadeL){
            let cor = readline.question("Qual a cor do livro?; r:red b:blue g:green : ")
        
            if(cor == "r"){
        
                let f_ou_r = readline.question("O livro e ficcao ou realidade?; f:ficcao r:realidade : ")
        
                if(f_ou_r == "f"){
                    livro_r_f++
                }
                else{
                    livro_r_r++
                }
            }
            else if(cor == "b"){
        
                let f_ou_r = readline.question("O livro e ficcao ou realidade?; f:ficcao r:realidade : ")
        
                if(f_ou_r == "f"){
                    livro_b_f++
                }
                else{
                    livro_b_r++
                }
            }
        
            else if(cor == "g"){
        
                let f_ou_r = readline.question("O livro e ficcao ou realidade?; f:ficcao r:realidade : ")
        
                if(f_ou_r == "f"){
                    livro_g_f++
                }
                else{
                    livro_g_r++
                }
            }
            
            else{
                console.log("\nisso não é uma cor\n")
            }
            x++
        }
        
        
        console.log(`\nlivros vermelho de ficção: ${livro_r_f}`)
        console.log(`livros vermelho de realidade: ${livro_r_r}`)
        console.log(`livros azul de ficção: ${livro_b_f}`)
        console.log(`livros azul de realidade: ${livro_b_r}`)
        console.log(`livros verde de ficção: ${livro_g_f}`)
        console.log(`livros verde de realidade: ${livro_g_r}\n`)
        
        
        sistema = 0
    }

    else if(sistema == 2){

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
    sistema = 0
        }

}


console.log(  "\no codigo acabou :0 \n")
