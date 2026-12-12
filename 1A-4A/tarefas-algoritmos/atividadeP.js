
const readline = require("readline-sync")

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

    else{

        let f_ou_r = readline.question("O livro e ficcao ou realidade?; f:ficcao r:realidade : ")

        if(f_ou_r == "f"){
            livro_g_f++
        }
        else{
            livro_g_r++
        }
    }

    x++
}

console.log()
console.log(`livros vermelho de ficção: ${livro_r_f}`)
console.log(`livros vermelho de realidade: ${livro_r_r}`)
console.log(`livros azul de ficção: ${livro_b_f}`)
console.log(`livros azul de realidade: ${livro_b_r}`)
console.log(`livros verde de ficção: ${livro_g_f}`)
console.log(`livros verde de realidade: ${livro_g_r}`)
console.log()

