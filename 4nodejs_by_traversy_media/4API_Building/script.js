import { createServer } from "http";
const port = process.env.PORT;

const users = [
    { id: 1, name: "Kanchana" },
    { id: 2, name: "Kanchana 2" },
    { id: 3, name: "Kanchana 3" }
];

// JSON Middleware
const JSONMiddleware = (req, res, next) => {
    res.setHeader('Content-Type', 'application/json');
    next();
};

// Route Handler for GET /api/users
const getUsersHandler = (req, res) => {
    res.write(JSON.stringify(users));
    res.end();
}

// Route Handler for GET /api/users/ :id
const getUserbyIdHandler = (req, res) => {
    const id = req.url.split('/')[3];
    const user = users.find((user) => user.id == id);
    if (user) {
        res.write(JSON.stringify(user));
    } else {
        res.write(JSON.stringify({ message: "User Not Found" }));
        res.statusCode = 404;
    }
    res.end();
}

// Route Handler for POST or GET other than uper two handlers
const getOtherHandler = (req, res) => {
    res.write(JSON.stringify({ message: "Route Not Found" }));
    res.statusCode = 404;
    res.end();
}

//Route Handler for POST /api/users 
const createUserHandler = (req, res) => {
    let body = '';
    //Listen for the data 
    req.on('data', (chunk) => {
        body += chunk.toString();
    });
    req.on('end', () => {
        const newUser = JSON.parse(body);
        users.push(newUser);
        res.statusCode = 201;
        res.write(JSON.stringify(users));
        res.end();
    });
};

// Start server
const server = createServer((req, res) => {
    JSONMiddleware(req, res, () => {
        if (req.url === '/api/users' && req.method === 'GET') {
            getUsersHandler(req, res);
        } else if (req.url.match(/\/api\/users\/([0-9])/) && req.method === 'GET') {
            getUserbyIdHandler(req, res);
        } else if (req.url === '/api/users' && req.method === 'POST') {
            createUserHandler(req, res);
        } else {
            getOtherHandler(req, res);
        }
    });
});

server.listen(port, () => {
    console.log(`Server is running on port ${port} \nGo to localhost :${port}`);
});