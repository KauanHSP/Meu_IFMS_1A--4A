N = int(input())
lista= [ ]
for i in range(N):
    lista.append( input() )
escada_base = N - 1
degrau = 0

for i in range(escada_base): 
    if i == escada_base :
        break
    degrau = degrau + 1

