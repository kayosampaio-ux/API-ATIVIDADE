const express = require('express');
const app = express();

app.use(express.json());

const alunos = []
const professores = []
const cursos = []

// GET
app.get('/alunos', (req, res) => {
    res.json(alunos);
});

app.get('/professores', (req, res) => {
    res.json(professores);
});

app.get('/cursos', (req, res) => {
    res.json(cursos);
});

// POST
app.post('/alunos', (req, res) => {
    const aluno = {
        id: alunos.length + 1,
        nome: req.body.nome,
        idade: req.body.idade,
        matricula: req.body.matricula,
        email: req.body.email
    };
    alunos.push(aluno);
    res.status(201).json(aluno);

alunos.push(aluno);
res.status(201).json(aluno);
});

app.post('/professores', (req, res) => {
    const professor = {
        id: professores.length + 1,
        nome: req.body.nome,
        idade: req.body.idade,
        matricula: req.body.matricula,
        email: req.body.email
    };
    professores.push(professor);
    res.status(201).json(professor);
});

app.post('/cursos', (req, res) => {
    const curso = {
        id: cursos.length + 1,
        nome: req.body.nome,
        cargaHoraria: req.body.cargaHoraria,
        professor: req.body.professor
    };
    cursos.push(curso);
    res.status(201).json(curso);
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});