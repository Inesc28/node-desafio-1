const { registrar, leer } = require("../operaciones.js");

const operation = process.argv[2];
const name = process.argv[3];
const age = process.argv[4];
const type = process.argv[5];
const color = process.argv[6];
const enfermedad = process.argv[7];

switch (operation) {
  case "registrar":
    registrar(name, age, type, color, enfermedad);
    break;
  case "leer":
    const citas = leer();
    console.log(citas);
    break;
  default:
    console.log("Operación no reconocida");
}
