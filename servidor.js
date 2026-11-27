import express from 'express'
import conectDB from './db.js'
const app = express()
const PORT = 3000

app.use(express.json())

//Listar todos os clientes e pelo nome
app.get('/clientes', async (req, res) => {
    const { nome } = req.query
    try {
        if (nome) {
            const sql = 'select * from tbClientes where nome like ?'
            const [result] = await conectDB.query(sql, [`%${nome}%`])

            if (result.length === 0) {
                return res.status(404).json({
                    mensagem: 'Nome não encontrado'
                })
            }
            return res.json(result)
        }
        const [result] = await conectDB.query('select * from tbClientes')
        res.json(result)

    } catch (error) {
        res.status(500).json({
            mensagem: "Erro ao conectar com o banco de dados"
        })
    }
})
//Busca por código
app.get('/clientes/:codCli', async (req, res) => {
    const { codCli } = req.params
    try {
        const sql = 'select * from tbClientes where codCli = ?'
        const [result] = await conectDB.query(sql, [codCli])

        if (result.length === 0) {
            return res.status(404).json({
                mensagem: 'Nome não encontrado.'
            })
        }
        res.json(result[0])
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao conectar com o banco de dados'
        })
    }
})
//Cadastrando clientes
app.post('/clientes', async (req, res) => {
    const { nome, cpf, email, telCel } = req.body
    try {
        const sql = 'insert into tbClientes(nome,cpf,email,telCel)values(?,?,?,?)'
        const [result] = await conectDB.query(sql, [nome, cpf, email, telCel])

        res.status(201).json({
            mensagem: 'Cadastrado com sucesso.',
            cliente: {
                codCli: result.insertID,
                nome,
                cpf,
                email,
                telCel
            }
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao conectar com o banco de dados'
        })
    }
})

//Alterando registros dos clientes
app.put('/clientes/:codCli', async (req, res) => {
    const { codCli } = req.params
    const { nome, cpf, email, telCel } = req.body
    try {
        const sql = 'update tbClientes set nome = ?, cpf = ?, email = ?, telCel = ? where codCli = ?'
        const [result] = await conectDB.query(sql, [nome, cpf, email, telCel, codCli])
        if (result.affectedRows === 0) {
            console.log(result.affectedRows)
            return res.status(404).json({
                mensagem: 'Alteração não realizada.'
            })
        }
        res.json({
            mensagem: 'Alteração realizada.',
            cliente: {
                codCli: Number(codCli),
                nome,
                cpf,
                email,
                telCel
            }
        })
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao conectar com o banco de dados'
        })
    }
})

//Excluindo clientes
app.delete('/clientes/:codCli', async (req, res) => {
    const { codCli } = req.params

    try {
        const sql = 'delete from tbClientes where codCli = ?'
        const [result] = await conectDB.query(sql, [codCli])

        if (result.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Cliente não foi excluído.'
            })
        }

        res.json({
            mensagem: 'Cliente excluído.'
        })


    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao conectar com o banco de dados'
        })
    }
})

//Executando o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})