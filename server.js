const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {

    if (req.url === '/favicon.ico') {
        res.writeHead(204);
        return res.end();
    }

    // MANEJO DEL FORMULARIO (POST)
    if (req.method === 'POST' && req.url === '/enviar') {

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            console.log('Datos recibidos:', body);

            //  redirigir a confirmación
            res.writeHead(302, {
                'Location': '/pages/confirmation'
            });
            res.end();
        });

        return; //  IMPORTANTE
    }

    // 🔽 MANEJO NORMAL (GET)
    let urlPath = req.url;

    if (urlPath === '/') {
        urlPath = '/index.html';
    } else if (!path.extname(urlPath)) {
        urlPath = `/pages${urlPath}.html`;
    }

    const filePath = path.join(__dirname, 'public', urlPath);

    fs.readFile(filePath, (err, content) => {

        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            return res.end('<h1>404 - No encontrado</h1>');
        }

        const ext = path.extname(filePath).toLowerCase();

        const mimeTypes = {
            '.html': 'text/html',
            '.js': 'text/javascript',
            '.css': 'text/css'
        };

        res.writeHead(200, {
            'Content-Type': mimeTypes[ext] || 'text/plain'
        });

        res.end(content);
    });

});

server.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});