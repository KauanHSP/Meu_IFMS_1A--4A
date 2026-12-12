a, b, c = input().split(" ")

a = int(a)
b = int(b)
c = int(c)

lista = [a, b, c]

lista.sort()

for i in range(3):
    if (i==0) :
        print(f"{lista[0]}")
    else :
        print(f"{lista[i]}")

print(f"\n{a}")
print(f"{b}")
print(f"{c}")