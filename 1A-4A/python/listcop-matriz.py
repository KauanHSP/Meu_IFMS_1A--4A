#matriz 3x4 com zeros
matriz = [[0 for j in range(4)] for i in range(3)] 
for linha in matriz:
    print(' '.join(map(str, linha)))

print('outra matriz\n')

matriz2 = [[i*j for j in range(4)] for i in range(3)]
#apenas a impressão da matriz
for linha in range(3):
    for coluna in range(4):
         print(f"{matriz2[linha][coluna]} ", end='')
    print()