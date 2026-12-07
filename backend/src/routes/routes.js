import {Router} from "express";
import db from '../db/connect.js';

const rotas = Router();

rotas.post('/usuarios',(req,res)=>{
    const {nome, email, senha} = req.body;
    if(!nome || !email || !senha){
        return res.status(400).json({
            message: "Preencha todos os campos"
        });
    }
    const sql = "INSERT INTO users (nome, email, senha) VALUES (?,?,?)";
    try{
        db.prepare(sql).run(nome, email, senha);
        res.status(201).json({
            message: "Usuário cadastrado com sucesso!"
        })
    } catch(erro){
        if (erro.code == "SQLITE_CONSTRAINT_UNIQUE"){
            return res.status(409).json({
                message: "E-mail já cadastrado!"
            })
        }
        res.status(500).json({
            message:"Erro interno do servidor!"
        });
    }
});

rotas.put("/usuarios/:id", (req, res)=>{
    const {id} = req.params
    const {nome, email, senha} = req.body;
    if(!nome || !email || !senha){
        return res.status(400).json({
            message: "Preencha todos os campos"
        });
    }
    const sql = ` UPDATE tarefas SET titulo = ?, descricao = ?, data = ? WHERE id = ?`;
})


