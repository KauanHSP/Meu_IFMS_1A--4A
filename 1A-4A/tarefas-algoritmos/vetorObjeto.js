const redaline = require("readline-sync")
let decisão = 0
let acesso = true
let carros = [
    {
        proprietario: "kauan",
        placa: "mad5678",
        cor: "amarelo",
        licenciamento: "pago"
    },
    {
        proprietario: "valentino",
        placa: "palm6767",
        cor: "verde",
        licenciamento: "devendo"
    }
]
do{
    decisão = redaline.question("\nquer adicionar carros a lista? sim/nao ")
    if(decisão=="nao"){
        acesso = false
    }
    else{
        decisão = parseInt(redaline.question("\nquantos carros quer adicionar? "))
        for(let i =0;i<decisão;i++){
            let a ={
                proprietario: redaline.question("\ndigite o proprietario: "),
                placa: redaline.question("digite uma placa: "),
                cor: redaline.question("digite a cor do carro: "),
                licenciamento: redaline.question("informe se está pago ou está devendo: ")
            }
            carros.push(a)
        }
    }
}while(acesso==true)



for(let i =0;i<carros.length;i++){
    console.log(`\nProprietário: ${carros[i].proprietario}`)
    console.log(`Placa: ${carros[i].placa}`)
    console.log(`Cor: ${carros[i].cor}`)
    console.log(`Lincenciamento: ${carros[i].licenciamento}\n`)
}
console.log()