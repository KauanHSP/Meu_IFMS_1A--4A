//função errada com variavel
let saldo1 = 0
let saldo2 = 0

function adsaldoErrado(valor,saldo){
    saldo += valor
}
adsaldoErrado(20,saldo1)
adsaldoErrado(30,saldo2)

console.log("\nfunção errada:")
console.log(saldo1)
console.log(saldo2)

//função certa com variavel
function adsaldo(valor,saldo){
    if(saldo == "saldo1"){
        saldo1 += valor
    }
    else{
        saldo2 += valor
    }
}

adsaldo(20,"saldo1")
adsaldo(30,"saldo2")

console.log("\nfunção certa")
console.log(saldo1)
console.log(saldo2)

//função certa com objeto
let conta1={
    poupança: 0
}
function adobjeto(valor,conta){
    conta.poupança += valor
}
adobjeto(50,conta1)
console.log("\njeito com objeto")
console.log(conta1.poupança)
console.log()