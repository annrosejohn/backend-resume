const jsonServer = require('json-server')
const server= jsonServer.create()
const router = jsonServer.router('db.json')
const middleware = jsonServer.defaults()
const port = process.env.PORT || 3001
server.use(middleware)
server.use(router)
server.listen(port, '0.0.0.0',()=>{
    console.log(`JSON server listening on port  ${port}`);
    
})