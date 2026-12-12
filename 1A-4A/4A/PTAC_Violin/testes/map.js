const usuarios =[
    {id:1, nome: 'João', idade: 25},
    {id:2, nome: 'Maria', idade: 30},
    {id:3, nome: 'Pedro', idade: 20},
    {id:4, nome: 'Ana', idade: 28},
    {id:5, nome: 'Lucas', idade: 22}
]

//const nomes = usuarios.map((u) => {
    //return u.nome
//});
    
const nomes = usuarios.map((u) => u.nome);

console.log(nomes);