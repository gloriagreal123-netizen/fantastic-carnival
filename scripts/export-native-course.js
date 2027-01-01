const fs = require("fs");
const path = require("path");

global.window = {};
require(path.join(__dirname, "..", "course-data.js"));

const destination = path.join(
  __dirname,
  "..",
  "android",
  "app",
  "src",
  "main",
  "assets",
  "course.json"
);

fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.writeFileSync(destination, JSON.stringify(global.window.PYTHON_COURSE, null, 2) + "\n");
console.log(`Exported ${global.window.PYTHON_COURSE.length} lessons to ${destination}`);
