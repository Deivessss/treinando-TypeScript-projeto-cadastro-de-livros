import express, {Request, Response} from "express"
import database from "./database"
import {QueryResult} from "pg"
const app = express()
app.use(express.json())

interface Livro {
    id: number
    nome: string
    autor: string
}

app.get("/", (req: Request, res: Response) => {
    res.send("Boas-vindas!")
})

app.post("/livros", async (req: Request, res: Response) => {
    const {nome, autor} = req.body
    if(!nome || !autor) {
        return res.status(400).json({erro: "Todos os campos são obrigatórios..."})
    }
    try{
        const resultado: QueryResult<Livro> = await database.query(
            "INSERT INTO livros (nome, autor) VALUES ($1, $2) RETURNING *",
            [nome, autor]
        )
        return res.status(201).json({
            sucesso: "Livro cadastrado com sucesso:", 
            livro: resultado.rows[0]
        })
    } catch (erro) {
        console.error(erro)
        return res.status(500).json({erro: "Erro interno do servidor."})
    }
})

app.get("/livros/consultar", async (req: Request, res: Response) => {
    try {
        const resultado:QueryResult<Livro> = await database.query("SELECT * FROM livros")
        return res.status(200).json(resultado.rows)
    } catch (erro) {
        console.error(erro)
        return res.status(500).json({erro: "Erro interno do servidor."})
    }
})

app.get("/livros/consultar/:id", async (req: Request, res: Response) => {
    try{
        const resultado:QueryResult<Livro> = await database.query(
            "SELECT * FROM livros WHERE id = $1",
            [Number(req.params.id)]
        )
        if (resultado.rows.length === 0){
            return res.status(404).json({erro: "Livro não encontrado."})
        } 
        return res.status(200).json({
            sucesso: "Livro encontrado com sucesso:", 
            livro: resultado.rows[0]
        })
    } catch (erro) {
        console.error(erro)
        return res.status(500).json({erro: "Erro interno do servidor."})
    }
})

app.delete("/livros/deletar/:id", async (req: Request, res: Response) => {
    try{
        const resultado:QueryResult<Livro> = await database.query(
            "DELETE FROM livros WHERE id = $1 RETURNING *",
            [Number(req.params.id)]
        ) 
        if (resultado.rows.length === 0){
            return res.status(404).json({erro: "ID não encontrado."})
        }
        return res.status(200).json({
            sucesso: "Livro deletado com sucesso.",
            livroDeletado: resultado.rows[0]
        })
    }catch(erro){
        console.error(erro)
        return res.status(500).json({erro: "Erro interno do servidor."})
    }
})

app.listen(3000, () => {
    console.log("Servidor ativado com sucesso: http://localhost:3000/")
})
