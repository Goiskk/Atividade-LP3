const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    console.log(req.url);
    
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    if(req.url === '/'){
        res.end(fs.readFileSync('./arquivo1.html'));
    }

    else if(req.url === '/pagina1'){
        res.end(fs.readFileSync('./arquivo1.html'));
    }

    else if(req.url === '/pagina2'){
        res.end(fs.readFileSync('./arquivo2.html'));
    }

    else if(req.url === '/pagina3'){
        res.end(fs.readFileSync('./arquivo3.html'));
    }

    else if(req.url === '/pagina4'){
        res.end(fs.readFileSync('./arquivo4.html'));
    }

    else if(req.url === '/pagina5'){
        res.end(fs.readFileSync('./arquivo5.html'));
    }

    else{
        res.statusCode = 404;
        res.end('<h1>Pagina nao encontrada</h1>');
    }

});

server.listen(3000, '0.0.0.0', () => {
    console.log('Servidor rodando em http://localhost:3000');
});