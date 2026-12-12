n_alunos= int(input("quantidade de alunos: "))
n_notas= int(input("numero de notas: "))

#criar matriz
matriz=[[[]for j in range(n_notas)] for i in range(n_alunos)]

#inserir os valores na matriz
for linha in range(n_alunos):
    for coluna in range(n_notas):
        matriz[linha][coluna]= int(input(f"notas individuais, do aluno {linha}"))
