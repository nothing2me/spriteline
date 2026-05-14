const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "..", "index.html");
const html = fs.readFileSync(filePath, "utf8");
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((match) => match[1]);

if (!scripts.length) {
  throw new Error("No inline scripts found in index.html");
}

for (const [index, script] of scripts.entries()) {
  try {
    new Function(script);
  } catch (error) {
    error.message = `Script ${index + 1} in index.html failed to parse: ${error.message}`;
    throw error;
  }
}

console.log(`Parsed ${scripts.length} inline script(s) from index.html`);
