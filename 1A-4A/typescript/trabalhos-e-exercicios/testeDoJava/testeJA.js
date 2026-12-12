export default class ContaBancaria {
    nomeT
    SaldoAtual

    constructor(nomeT,SaldoAtual){
        this.nomeT = nomeT
        this.SaldoAtual = SaldoAtual
    }

    depositar(deposito) {
        this.SaldoAtual += deposito
    }
    sacar(dinheiroSaque) {//aprendi sobre o "|"" quando um metodo pode retorna dois tipos diferentes
        if(dinheiroSaque > this.SaldoAtual){
            console.log('Saldo insuficiente para a transação')
        }
        else{
            this.SaldoAtual -= dinheiroSaque
        }
    }
}