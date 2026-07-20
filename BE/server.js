import http from 'http'
import express from 'express'


const app = express()
const PORT = 3000


app.get('/', (req, res)=>{
    res.send('Hello, World!')
})

app.get('/about', (req, res)=>{
    res.send('About Page')
})

app.get('/contact', (req, res)=>{
    res.send('Contact Page')
})

app.get('/profile',(req,res)=>{
    res.send('Profile Page');
})
// const server = http.createServer((req, res)=>{
//     res.writeHead(404, {'Content-Type': 'text/plain'})
//     res.write('Hello, World!1')
//     res.end('Hello, World!2')
// })

// server.listen(3000, ()=>{
//     console.log('Server is running on port 3000')
// })


app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})