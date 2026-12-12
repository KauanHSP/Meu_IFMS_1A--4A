import ContaBancaria from "./testeJA.js";

export default class ContaPoupanca extends ContaBancaria {
    calcularRendimento(taxa) {
        return this.SaldoAtual * (taxa/100)
    }
}