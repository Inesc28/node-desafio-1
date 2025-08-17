const fs = require("fs");

function registrar(name, age, type, color, enfermedad) {
  let citas = [];
  try {
    const data = fs.readFileSync("citas.json", "utf-8");
    citas = JSON.parse(data);
  } catch (e) {}
  citas.push({ name, age, type, color, enfermedad });
  fs.writeFileSync("citas.json", JSON.stringify(citas, null, 2));
}

function leer() {
  const data = fs.readFileSync("citas.json", "utf-8");
  return JSON.parse(data);
}

module.exports = { registrar, leer };
