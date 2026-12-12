import ContaPoupanca from "./contaPoupanca.ts";

const conta = new ContaPoupanca("Maria", 1000);

conta.depositar(500);
console.log(conta.SaldoAtual)//1500

conta.sacar(200);
console.log(conta.SaldoAtual)//1300

console.log(conta.calcularRendimento(5)); // 65 (5% de 1300)