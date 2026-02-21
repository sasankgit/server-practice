const http = require('http');

const server = http.createServer((req,res) => {
    String body;

    req.on('data',chunk => body += chunk);
    req.on('end' , () => {
        if(body == "test"){
            console.log("sucess")
        }
        else{
            console.log("fail")
        }
        console.log(body);
        res.end('OK');
    });
});

server.listen(8888,() => console.log('Server listening on port 8888'));
