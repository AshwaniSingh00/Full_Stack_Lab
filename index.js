const http = require('http');
const fs=require('fs');
const os = require('os'); 


const port=3000;
const server =http.createServer((req,res)=>{
    if(req.method==='GET' && req.url==='/updateUser')
    {
        const data =`Visitor at ${new Date().toISOString()}\n`;
        fs.appendFileSync('visitors.log',data);
        res.end('Visitor added');
    }
    else if(req.method==='GET' && req.url==='/saveLog')
    {
        const data=fs.existsSync('visitors.log')?fs.readFileSync('visitors.log','utf-8'):'';
        res.end(data);
    }
    else if(req.method === 'POST' && req.url==='/backup')
    {
        if(fs.existsSync('visitors.log'))
        {
            const data=fs.readFileSync('visitors.log');
            fs.writeFileSync('backup.log',data);
        }
        req.end('Backup Created');
    }
    else if(req.method === 'GET' && req.url==='/clearLog')
    {
        fs.writeFileSync('visitors.log','');
        res.end("Log Cleared");
    }
    else if(req.method === 'GET' && req.url ==='/serverInfo'){
        const info={
            platform:os.platform(),
            cpus:os.cpus().length,
            uptime:os.uptime()
        };
        res.setHeader('Content-Type','application/json');
        res.end(JSON.stringify(info));
    }
    else{
        res.statusCode=404;
        res.end("Route not found");
    }
});
server.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`);
})