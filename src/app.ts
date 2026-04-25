import { createServer } from 'node:http';
import { PORT, HOST } from './config/index.ts';

const server = createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Hello, World!\n');
});

console.log('port', PORT, 'host', HOST);
server.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}/`);
})