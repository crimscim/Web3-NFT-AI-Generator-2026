// Enkel røyktest: sjekker at alle .js-filer i rotmappen har gyldig syntaks.
// Koden kjøres ikke; bare `node --check` brukes.
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const rot = path.resolve(__dirname, "..");
const filer = fs.readdirSync(rot).filter((f) => f.endsWith(".js"));
if (filer.length === 0) {
  console.error("Fant ingen .js-filer i rotmappen");
  process.exit(1);
}
for (const fil of filer) {
  execFileSync(process.execPath, ["--check", path.join(rot, fil)], { stdio: "inherit" });
  console.log("OK  " + fil);
}
console.log("Alle filer har gyldig syntaks.");
