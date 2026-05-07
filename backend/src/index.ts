import express from 'express'

const app = express()
const port = 3000

app.use(express.json())

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Hello, World!' })
})

app.get('/users', (req, res) => {
    res.status(200).json({
        data: {
            infos: {
                users: [
                    { name: "Lorena", age: 18 }
                ]
            }
        }
    })
})

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`)
})