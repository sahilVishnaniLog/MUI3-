const http = require("http");
const url = require("url");
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true); // the url
  const path = parsedUrl.pathname;
  const method = req.method;
  if (path === "/" && method === "GET") {
    // if there is a get Request
    res.writeHead(200, { "Content-type": "text/plain" });
    res.end("Welcome to the homepage");
  } else if (path === "/about" && method === "GET") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("About page");
  } else if (path === "/api/users" && method === "GET") {
    res.writeHead(200, { "Content-type": "text/plain" });
    const users = {
      id: 1,
      name: "john",
      id: 2,
      name: "jane",
    };
    res.end(JSON.stringify(users));
  } else {
    res.writeHead(404, { "Content-type": "text/plain" });
    res.end("Not Found");
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT} `);
});
