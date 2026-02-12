import http from 'http'

//create the server here 
// 
const server = http.createServer((req, res) => {
    const url = req.url
    if (url === '/' && req.method === 'GET') {
        res.writeHead(200, 'hehe,loaded the content')
        res.end('Home page')
    }
    else if (url === '/about' && req.method === 'GET') {
        res.writeHead(200, 'hehe,loaded the content')
        res.end('About page')
    }
    else if (url === '/contact' && req.method === 'GET') {
        res.writeHead(200, 'hehe,loaded the content')
        res.end('contact page')
    }
    else {
        res.writeHead(400)
        res.end('not found')
    }

})
const PORT = 3000

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})