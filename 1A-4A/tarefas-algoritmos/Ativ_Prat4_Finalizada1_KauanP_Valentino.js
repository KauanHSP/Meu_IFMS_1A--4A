const readline = require("readline-sync")

let carros = [

    {
        proprietario: "Paulo",
        placa: "ABC1234",
        marcaModelo: "Pegeout 207",
        cor: "Rosa",
        licenciamento: "pendente",
        transferirPara(nomeNovoProp){
            this.proprietario = nomeNovoProp
        }
    },
    {
        proprietario: "Yasmin",
        placa: "HJI2213",
        marcaModelo: "Fusca",
        cor: "Vermelho",
        licenciamento: "ok",
        transferirPara(nomeNovoProp){
            this.proprietario = nomeNovoProp
        }
    }
]

//variaveis
let carro = {};
let decisão;
let encontrado;
//variaveis especificas para a opção 4
let placa;
let ProprietarioNovo;
let posicaoDoCarro;

//funções
function cadastrar(NumeroDeRepeticao){
    for(let i = 0 ; i<NumeroDeRepeticao ; i++ ){
        carro = {
            proprietario: readline.question(`\nDigite o nome do proprietario do veiculo ${i+1}: `),
            placa: readline.question(`\nDigite a placa do veiculo ${i+1}: `),
            marcaModelo: readline.question(`\nDigite a marca e o modelo do veiculo ${i+1}: `),
            cor: readline.question(`\nDigite a cor do veiculo ${i+1}: `),
            licenciamento: readline.question(`\nDigite se o veiculo ${i+1} esta licenciado ou nao: `),
            transferirPara(nomeNovoProp){
            this.proprietario = nomeNovoProp
            }
        }
        carros.push(carro)
    }
}
function ListarVeiculos(){
    for(let i = 0 ; i<carros.length ; i++ ){
        console.log(`carro ${i+1}:\n   Proprietario: ${carros[i].proprietario}\n   placa: ${carros[i].placa}\n   Marca e Modelo: ${carros[i].marcaModelo}\n   Cor: ${carros[i].cor}\n   Licenciamento: ${carros[i].licenciamento}\n`)
    }
}
function ProcurarPlaca(placa){
    encontrado = false
    for(let i = 0 ; i<carros.length ; i++){
        if(placa == carros[i].placa){
            console.log(`\nPlaca: ${placa} encontrada com sucesso!\n\nModelo: ${carros[i].marcaModelo} ; Dono: ${carros[i].proprietario} ; Cor: ${carros[i].cor} ; Licenciamento: ${carros[i].licenciamento}\n`)
            encontrado = true
            break
        }
    }
    if (encontrado == false){
        console.log("\ncarro não encontrado")
    }
}
function ProcessoDeTransferencia(){
    placa = readline.question("\nqual é a placa do carro que sera transferido? ")
    ProprietarioNovo = readline.question("\nQual sera o novo proprietario? ")
    encontrado = false
    for(let i = 0 ; i<carros.length ; i++ ){
        if(carros[i].placa == placa){
            posicaoDoCarro = i 
            encontrado = true
            break
        }
    }
    if(encontrado == true){
        carros[posicaoDoCarro].transferirPara(ProprietarioNovo)
    }
    else{
        console.log("\nveiculo nao encontrado")
    }
}

let opcoes = 5;
while (opcoes != 5) {
    opcoes = readline.question("\nO que deseja fazer?\n1 - cadastrar veiculo;\n2 - listar veiculos;\n3 - busca veiculo por placa;\n4 - transferir veiculo para outro proprietario;\n5 - sair\n")
    if (opcoes == 1) {
        decisão = parseInt(readline.question("quantos carros deseja adicionar?\n"))
        cadastrar(decisão)
    } else if (opcoes == 2) {
        ListarVeiculos()
    } else if (opcoes == 3) {
        decisão = readline.question("\nQual placa de carro procuras?\n")
        ProcurarPlaca(decisão)
    } else if (opcoes == 4) {
        ProcessoDeTransferencia()
    }
}
