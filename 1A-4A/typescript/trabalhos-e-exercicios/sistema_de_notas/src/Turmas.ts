import Aluno from "./Alunos.ts";
class turma {
    nome: string;
    alunos: Aluno[]

    constructor(nome: string, alunos: Aluno[]){
        this.nome = nome
        this.alunos = alunos
    }
}
