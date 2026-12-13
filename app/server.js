const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const server = http.createServer((req, res) => {
    if (req.url === '/health') {
        res.writeHead(200, {'Content-Type': 'text/plain'});
        return res.end('Healthy');
    }

    if (req.url === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        return res.end(`
            <html>
            <head>
                <title>AWS Assignment 6</title>
                <style>
                    body {
                        font-family: Arial;
                        text-align: center;
                        background: #eaf2f8;
                        padding: 80px;
                    }
                    h1 { color: #1565c0; }
                </style>
            </head>
            <body>
                <h1>Welcome to AWS Assignment 6!</h1>
                <h2>Highly Available Web Application</h2>
                <p>Deployed using AWS CodePipeline and CodeBuild.</p>
                <p>Running on EC2 Auto Scaling Group.</p>
            </body>
            </html>
        `);
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
