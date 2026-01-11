
const fs = require('fs');        
const path = require('path');    
const http = require('http');    


const PORT = 8080;


const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml'
};


const server = http.createServer((req, res) => {
  
  const filePath = path.join(
    __dirname,
    req.url === '/' ? 'index.html' : req.url
  );

  // Try to read the requested file
  fs.readFile(filePath, (err, data) => {
    if (err) {
      // If something goes wrong (like the file doesn't exist),
      // send a simple 404 error page
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - File not found</h1>');
      return;
    }

    // Get the file extension so we know what content type to use
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'text/plain';

    // Send the file back to the browser
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

// Start the server and show the link in the console
server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}/`);
});
