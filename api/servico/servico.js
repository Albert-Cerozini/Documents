function servicoBuscarFatoPorFato (ano)
{
    return ano;
}
const express = require('express');
const app = express();

app.get('/',(req,res) =>{
    res.send('Hello World!');
});

app.listen(8080,() => {
    let data = new Date();
    console.log("Servidor node iniciado")
})