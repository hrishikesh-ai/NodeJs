// const fs = require("fs");

// let text = fs.readFileSync("file.txt", "utf-8");
// console.log(text)

// for (i=0; i<=100000000000000; i++){
//     const writeText = "\nThis is write text";
//     fs.appendFileSync("file.txt", writeText, "utf-8")
// }

// text = fs.readFileSync("file.txt", "utf-8");
// console.log(text)

const http = require("http");

const server = http.createServer((req, res) => {
    console.log(req.url)
    if (req.url.endsWith("/")){
        res.writeHead(200, { "Content-Type": "text/html" });
        res.write("<h1>Hello Babu, Call karu</h1><br><a href='/api/data'><button>Data Page</button></a>");
        res.end();
    }
    else if (req.url.endsWith("/api/data")){
        res.writeHead(200, { "Content-Type": "application/json" });
        res.write(JSON.stringify({ "name": "Hrishikesh" }));
        res.end();
    }
})

server.listen(3000, (req, res) => console.log("Server running at http://localhost:3000"));