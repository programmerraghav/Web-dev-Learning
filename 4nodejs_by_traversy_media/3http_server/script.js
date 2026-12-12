import http from "http";
import fs from "fs/promises";
import url from "url";
import path from "path";
const port = process.env.PORT;


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(__dirname, __filename);
const server = http.createServer(async (req, res) => {
    // res.write("Hello, World!"); // if we use this function then we dont have to put data in .end function.
    // res.setHeader('Content-Type', 'text/html');
    // res.statusCode = 404;

    try {
        //check if GET request
        if (req.method !== 'GET') {
            throw new Error("Method not allowed");
        }
        let filePath;
        if (req.url === '/') {
            // res.writeHead(500, { 'Content-Type': 'text/html' });
            // res.end("<h1>Hello World </h1>");

            filePath = path.join(__dirname, 'Headings_and_paragraph.html');
        } else if (req.url === '/about') {
            // res.writeHead(404, { 'Content-Type': 'text/html' });
            // res.end("<h1>404 not found</h1>");

            filePath = path.join(__dirname, 'about.html');
        } else {
            // res.writeHead(500, { 'Content-Type': 'text/html' });
            // res.end("<h1>Not found</h1>");

            throw new Error("Not Found");
        }
        const data = await fs.readFile(filePath, 'utf-8');
        res.setHeader('Content-Type', 'text/html');
        res.write(data);
        res.end();

    } catch (error) {
        res.writeHead(500, { 'Content-Type': 'text/html' });
        res.end(`${error.message}`);
    }
    console.log(req.url);
    console.log(req.method);
});

server.listen(port, () => {
    console.log(`Server running on port ${port}`);
});