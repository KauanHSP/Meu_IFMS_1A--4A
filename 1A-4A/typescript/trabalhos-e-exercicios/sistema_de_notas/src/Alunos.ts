export default class Aluno {
    nome: string;
    Notas: number[]
    

    constructor(nome: string, Notas: number[]){
        this.nome = nome
        this.Notas = Notas
    }
    
    

    calcularMedia(): number {
        let a: number = 0

        for(let i = 0; i  < this.Notas.length; i++){
            a += this.Notas[i]
        }
        return a/this.Notas.length
    }

    estaAprovado(mediaMinima: number): boolean {
        if( this.calcularMedia() >= mediaMinima){
            return true
        }
        else{
            return false
        }
    }
}

