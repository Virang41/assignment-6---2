// ===============================
// Simple Node.js Web Server
// ===============================

// Import core Node.js modules
const http = require('http'); // To create a web server
const fs = require('fs');     // To read files like HTML and CSS
const path = require('path'); // To handle file paths easily

// Define the port where our server will run
const PORT = 3000;

// -------------------------------
// Helper function to serve HTML pages
// -------------------------------
// This function reads a file from disk and sends it to the browser.
// If there’s an error reading the file, it sends a 500 error.
function servePage(res, filePath, statusCode) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      // Something went wrong while reading the file
      res.writeHead(500, { 'Content-Type': 'text/html' });
      res.end('<h1>500 - Internal Server Error</h1>');
    } else {
      // File read successfully, send it to the browser
      res.writeHead(statusCode, { 'Content-Type': 'text/html' });
      res.end(data);
    }
  });
}

// -------------------------------
// Create the server
// -------------------------------
const server = http.createServer((req, res) => {
  let filePath; // This will hold the path of the file we want to serve

  // -------------------------------
  // Routing: decide which page to show
  // -------------------------------
  switch (req.url) {
    case '/':
    case '/home':
      // User asked for the home page
      filePath = path.join(__dirname, 'pages', 'home.html');
      servePage(res, filePath, 200);
      break;

    case '/about':
      // User asked for the about page
      filePath = path.join(__dirname, 'pages', 'about.html');
      servePage(res, filePath, 200);
      break;

    case '/contact':
      // User asked for the contact page
      filePath = path.join(__dirname, 'pages', 'contact.html');
      servePage(res, filePath, 200);
      break;

    case '/style.css':
      // Special case: serve the CSS file
      const cssPath = path.join(__dirname, 'public', 'style.css');
      fs.readFile(cssPath, (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end('CSS file not found');
        } else {
          res.writeHead(200, { 'Content-Type': 'text/css' });
          res.end(data);
        }
      });
      break;

    default:
      // If the route is not recognized, show our custom 404 page
      filePath = path.join(__dirname, 'pages', '404.html');
      servePage(res, filePath, 404);
      break;
  }
});

// -------------------------------
// Start the server
// -------------------------------
server.listen(PORT, () => {
  console.log(`✅ Server is running! Open http://localhost:${PORT} in your browser`);
});
