const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());
const port = 3001;

const precos={
    banana:3.00,
    ameixa:2.00,
    batata:2.50,
}

app.post("/calcularValor",(req,res)=>{
    // qtd = quantidade
    const {qtd, produto} = req.body;

     if(qtd === undefined || produto === undefined){
        return res.status(400).json({error:'Quantidade e produto são obrigatórios'});
    }

    const precoUnitario = precos [produto.toLowerCase()];

    if(precoUnitario ===undefined){
         return res.status(400).json({error:'Produto não encontrado'});
    }

    const valorTotal = qtd * precoUnitario;
    res.json({valorTotal:valorTotal.toFixed(2)})
})

app.listen(port,()=>{
console.log(`Servidor rodando na porta${port}`)
})