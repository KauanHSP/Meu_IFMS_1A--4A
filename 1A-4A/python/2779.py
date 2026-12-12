from builtins import input, int, len, print, range, set


n = int(input())
m= int(input())

lista = [ ]

i = 0

for i in range(0, m, 1):
    lista.append( int(input()))

setLista = set(lista)
    
print ( n - len(setLista))

    
