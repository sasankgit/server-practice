const http = require('http')

const s = http.createServer((req,res) => {
    let body = "";

    req.on('data',message => body += message )
    req.on('end', () =>{
        console.log(body);
        res.end('ok');
    });


});

s.listen(8000, () => console.log("running at 8000"))