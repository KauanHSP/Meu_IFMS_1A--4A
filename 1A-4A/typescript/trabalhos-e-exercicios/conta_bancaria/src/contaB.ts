export default class ContaBancaria {
    nomeT: string;
    SaldoAtual: number

    constructor(nomeT:string,SaldoAtual:number){
        this.nomeT = nomeT
        this.SaldoAtual = SaldoAtual
    }

    depositar(deposito: number): void {
        this.SaldoAtual += deposito
    }
    sacar(dinheiroSaque: number): string | void  {//aprendi sobre o "|"" quando um metodo pode retorna dois tipos diferentes
        if(dinheiroSaque > this.SaldoAtual){
            console.log('Saldo insuficiente para a transação')
        }
        else{
            this.SaldoAtual -= dinheiroSaque
        }
    }
}