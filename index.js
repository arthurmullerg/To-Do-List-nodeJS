const express = require('express');
var bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


app.engine('html', require('ejs').renderFile);
app.set('view engine', 'html');
app.use('/public', express.static('public'));
app.set('views', __dirname + '/views');


var tarefasList =['Arrumar o quarto', 'Estudar', 'Fazer exercícios'];

app.post('/', (req, res)=>{
    tarefasList.push(req.body.tarefa);
    res.render('index',{tarefas:tarefasList});
})

app.get('/', (req, res) => {
    res.render('index',{tarefas:tarefasList});
});

app.get('/deletar/:id', (req,res)=>{
    tarefasList.splice(req.params.id,1);
    res.redirect('/');
});



app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});