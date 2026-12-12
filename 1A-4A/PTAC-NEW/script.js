let num = document.getElementById("num")
let p = document.getElementById("paragrafo")


function calcular(){
    if(num.value % 2 == 0){
        p.innerHTML = "Par"
    }
    else{
        p.innerHTML = "ímpar"
    }
}

