// importação de módulo do node para tratamento de arquivo
const fs = require("fs")

fs.readFile("teste.txt","utf8", (erro,dados) =>{
    if(erro){
        console.log(erro);
    }
    else{
        console.log(dados);
    }
})
// Mostra as informações passadas no terminal
console.log(process.argv.slice(2))

// Guarda as informações em uma variavel e printa na tela
const argumentos = process.argv.slice(2)
console.log(argumentos);

fs.writeFile("teste2oretorno.txt", argumentos.toString(), "utf8",(erro,)=>{
    if(erro){
        console.log("Deu ruim")
    }
    else{
        console.log("Arquivo criado com sucesso")
    }
})