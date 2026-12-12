v = int( input() ) 

print(v)

n100 = int(v / 100)

v = v % 100

n50 = int(v / 50)

v = v % 50

n20 = int(v / 20)

v = v % 20

n10 = int(v / 10)

v = v % 10

n5 = int(v / 5)

v = v % 5

n2 = int(v / 2)

v = v % 2

n1 = int(v / 1)

v = v % 1
print(f"{n100} nota(s) de R$ 100,00")
print(f"{n50} nota(s) de R$ 50,00")
print(f"{n20} nota(s) de R$ 20,00")
print(f"{n10} nota(s) de R$ 10,00")
print(f"{n5} nota(s) de R$ 5,00")
print(f"{n2} nota(s) de R$ 2,00")
print(f"{n1} nota(s) de R$ 1,00")