
x, y, z = input().split(" ")
x = int(x)
y = int(y)
z = int(z)

if (y**2 + z**2) != x**2 :
    print("Nao eh retangulo!")
else :
    zm = z /2 

    s = ((y * z) / 2) 
    c = (zm*zm) * 3
   
    cm = c / 2 
    resu = s + cm
    print(f"AREA = {resu:.0f}")