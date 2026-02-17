const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8030;


function servepage(res, filepath, statuscode) {
  fs.readFile(filepath, (err, data) => {
    if (err) {

      res.writeHead(500, { 'Content-Type': 'text/html' });
      res.end('<h1>500 - server erroe</h1>');

    }
    else {
      res.writeHead(statuscode, { 'Content-Type': 'text/html' });
      res.end(data);
    }
  });
}


const server = http.createServer((req, res) => {
  let filepath;
  switch (req.url) {

    case '/':
    case '/home':
      filepath = path.join(__dirname, 'pages', 'home.html');
      servepage(res, filepath, 200);
      break;

    case '/about':
      filepath = path.join(__dirname, 'pages', 'about.html');
      servepage(res, filepath, 200);
      break;

    case '/contact':
      filepath = path.join(__dirname, 'pages', 'contact.html');
      servepage(res, filepath, 200);
      break;

    case '/style.css':
      const csspath = path.join(__dirname, 'public', 'style.css');
      fs.readFile(csspath, (err, data) => {
        if (err) {

          res.writeHead(404);
          res.end('css file is missing');
        }
        else {
          res.writeHead(200, { 'content-type': 'text/css' });
          res.end(data);
        }
      });
      break;

    default: filepath = path.join(__dirname, 'pages', '404.html');
      servepage(res, filepath, 404);
      break;
  }
});

//start server
server.listen(PORT, () => {
  console.log(`server is running for home.html,about.html, contact.html http://localhost:${PORT}`);
});
