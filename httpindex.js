const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, {"content-type":"text/plain"});
    res.end('Hello World');

    if (req.url === "/" && req.method === "GET"){
        res.end("Hello world");
    }else if (req.url === "/home" && req.method === "GET"){
        res.end("Homepage");
    }else{
        res.end("Not found");
    }
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
})
