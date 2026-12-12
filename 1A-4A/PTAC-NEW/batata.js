let num = 0
let i = 0
while(i<200){
    num = Math.trunc(Math.random()*41)
    if (num == 40){
        console.log("40 encontrado, vez: " + i + " e valor: " + num)
    }
    i++
}