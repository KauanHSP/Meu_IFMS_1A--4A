n = int(input())
s = [ ]

for x in range(0 ,n ): {
    s.append( int( input( ) ) ) }

cont = 1
for x in range(1, n ): 
    if (s[x] != s[x-1]) :
        cont += 1
print(cont)
