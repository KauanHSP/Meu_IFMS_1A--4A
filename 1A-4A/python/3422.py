n = int(input())


for x in range(0,n ):
    t, p = input().split(" ")
    t = int(t)
    if ( p == "1T"):
        if ( t <= 45):
            print(t)
        else :
            t = t -45
            print(f"{45}+{t}")
    else :
        if ( t <= 45):
            print(t + 45)
        else :
            t = t -45
            print(f"{90}+{t}")
