import Produto from "./Produto.ts";

const produto = new Produto("Notebook", 3000, 2);
console.log(produto.calcularTotal()); // 6000
produto.aplicarDesconto(10); // Preço agora é 2700
console.log(produto.preco)