lista =[79,32,99,111,110,104,101,99,105,109,101,110,116,111,32,233,32,105,110,102,105,110,105,116,111,]
palavra = ''
for (i=0;i< lista.length ;i++){
    let chars = String.fromCharCode(lista[i]);
    palavra += chars
}
console.log(palavra)
console.log(String.fromCharCode(233))