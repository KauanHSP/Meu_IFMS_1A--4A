const readline = require("readline-sync")

let nomes = []

for(let i = 0; i<5; i++){
    nomes.push(readline.question("digite um nome: "))
}
for(let i = 0; i<nomes.length; i++){
    console.log(nomes[i])
}


