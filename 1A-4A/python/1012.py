A, B, C, = input().split(" ")

A = float(A)
B = float(B)
C = float(C)

tri = (A * C) / 2
cir = (C ** 2) * 3.14159
tra = ((A + B) * C) / 2
qua = B * B
ret = A * B

print(f"TRIANGULO: {tri:.3f}")
print(f"CIRCULO: {cir:.3f}")
print(f"TRAPEZIO: {tra:.3f}")
print(f"QUADRADO: {qua:.3f}")
print(f"RETANGULO: {ret:.3f}")