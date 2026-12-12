lista =[79,32,99,111,110,104,101,99,105,109,101,110,116,111,32,233,32,105,110,102,105,110,105,116,111,]
palavra = ''
for x in range(0, len(lista)):
    palavra += chr(lista[x])
print(palavra)