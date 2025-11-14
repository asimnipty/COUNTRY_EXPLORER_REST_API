// Step 1: Import required built-in modules
const fs = require("fs");
const path = require("path");
const { fetchCountries } = require("./countries-services");

// Step 2: Define the handleRequest() function
function handleRequest(req, res) {
  // 1. Get the requested URL path and make it relative
  let filePath = "." + req.url;

  // 2. Default route (main page)
  if (filePath === "./") {
    filePath = "./index.html";
  }
  // 3. Route for detail page
  else if (filePath.startsWith("./detail.html")) {
    filePath = "./detail.html";
  }
  // ✅ Add this new route for API endpoint
  else if (filePath === "./countries" && req.method === "GET") {
    // Call fetchCountries() and handle response
    fetchCountries()
      .then((data) => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(data));
      })
      .catch((error) => {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Error fetching countries: " + error);
      });
    return; // end function to prevent further code execution
  }

  // 4. Get the file extension
  const extname = String(path.extname(filePath)).toLowerCase();

  // 5. If the file extension exists, call readAndServe() later (you’ll define it soon)
  if (extname) {
    readAndServe(filePath, extname, res);
  }
}

// 6. Export handleRequest function
module.exports = { handleRequest };

// Step 3: Define getContentType() function
function getContentType(extname) {
  let contentType = ""; // 1. Initialize variable

  // 2. Switch based on file extension
  switch (extname) {
    case ".html":
      contentType = "text/html";
      break;
    case ".js":
      contentType = "text/javascript";
      break;
    case ".css":
      contentType = "text/css";
      break;
    case ".png":
      contentType = "image/png";
      break;
    case ".svg":
      contentType = "image/svg+xml";
      break;
    case ".json":
      contentType = "application/json";
      break;
    default:
      contentType = "text/plain"; // fallback type
  }

  return contentType; // 10. Return contentType
}

module.exports = { handleRequest, getContentType };
// Step 4: Define readAndServe() function
function readAndServe(filePath, extname, res) {
  // 1. Decode filePath to handle spaces and special characters
  filePath = decodeURIComponent(filePath);

  // 2. Check if the file exists
  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("File not found");
    return;
  }

  // 3. Read the file asynchronously
  fs.readFile(filePath, (error, content) => {
    if (error) {
      // 3.1 Handle read error (e.g., permission or missing file)
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Server error: " + error.code);
    } else {
      // 3.2 File read successfully — determine content type
      let contentType = getContentType(extname);

      // 3.3 Send success response
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content, "utf-8");
    }
  });
}

module.exports = { handleRequest, getContentType, readAndServe };
