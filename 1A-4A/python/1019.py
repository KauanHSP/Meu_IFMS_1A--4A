x =int(input())

h= int(x / 60 / 60)

x = x - (h*60*60)

m= int(x / 60)

x = x%60

s= int( x )

print(f"{h}:{m}:{s}")