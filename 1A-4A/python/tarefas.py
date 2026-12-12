a = int(input("informe o valor da reta 1: "))
b = int(input("informe o valor da reta 2: "))
c = int(input("informe o valor da reta 3: "))

if ( a+b>c and a+c>b and b+c>a):
    print("essa retas podem formar um triangulo.")
else:
    print("essa retas não podem formar um triangulo.")
