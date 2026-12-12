import ContaBancaria from "./contaB.ts";

export default class ContaPoupanca extends ContaBancaria {
    calcularRendimento(taxa: number): number {
        return this.SaldoAtual * (taxa/100)
    }
}