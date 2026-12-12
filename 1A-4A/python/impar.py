a = float( input() )
b = float( input() )
c = float( input() )
d = float( input() )
e = float( input() )
f = float( input() )

lista = [a, b, c, d, e, f]

posi = 0

for x in range(6):
    if lista[x] > 0 :
        posi+= 1

print(f"{posi} valores positivos")