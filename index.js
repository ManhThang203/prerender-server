const prerender = require("prerender");
const server = prerender({
  chromeLocation:
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
});
server.start();
