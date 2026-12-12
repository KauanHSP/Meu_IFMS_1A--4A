n = int(input())

x = 0

a= -1

for x in range(0,n,365) :
    a =  a + 1
    print(a)
    print(x)

n = n - (a * 365)

m= int(n/30)

n = n%30

d=n

print(f"{a} ano(s)")
print(f"{m} mes(es)") 
print(f"{d} dia(s)")
print(x)
