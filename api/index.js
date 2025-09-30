import express from 'express'
import {servicoBuscarFatoPorFato} from './servico/servico.js';
import fatosHistoricos from './dados/fatos.js';

const app = express();

app.get('/', (req, res) => {

    let anoFato = req.query.ano;

    var fato = servicoBuscarFatoPorAno (anoFato);

    res.json({ano:fato});

});

function servicoBuscarFatoPorAno (ano)
{
}
//Aqui entrará a lógica da busca do fato