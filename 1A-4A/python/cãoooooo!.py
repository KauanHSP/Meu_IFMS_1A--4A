N = int( input())

nome = " "

notas = 0

nuno = 0
resu = 0

for i in range(N):
    nome = input()
    notas= input().split(" ")
    notas = list(map(float, notas))
    nuno = len(notas)

    if nuno == 1 :
        resu=float(notas[0] / 2)

        print(f"{nome}: {resu:.1f}")
    elif nuno == 2 :
        resu= float( (notas[0] + notas[1]) / 2)
        print(f"{nome}: {resu:.1f}")
    elif nuno == 3 :
        resu= float(sum(notas) / 3)
        print(f"{nome}: {resu:.1f}")
    elif nuno == 4 :
        notas.sort()
        del(notas[0])
        resu= float(sum(notas) / 3)
        print(f"{nome}: {resu:.1f}")
