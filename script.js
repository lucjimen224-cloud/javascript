const familiares = [
  {
    nombre: "María",
    parentesco: "madre",
    edad: 48,
    hobbies: ["leer", "cocinar", "caminar"],
    mascota: "Coca",
    estado: "casada"
  },
  {
    nombre: "Carlos",
    parentesco: "padre",
    edad: 52,
    hobbies: ["fútbol", "viajar", "música"],
    mascota: "Tita",
    estado: "casado"
  },
  {
    nombre: "Sofía",
    parentesco: "hermana",
    edad: 22,
    hobbies: ["pintar", "cine", "dibujo"],
    mascota: "Luna",
    estado: "soltera"
  },
  {
    nombre: "Mateo",
    parentesco: "hermano",
    edad: 19,
    hobbies: ["videojuegos", "gimnasia", "series"],
    mascota: "Pepito",
    estado: "en pareja"
  }
];

console.log("1) Array completo:", familiares);
console.log("2) Primer familiar:", familiares[0]);
console.log("3) Nombre del tercer familiar:", familiares[2].nombre);
console.log("4) Edad del segundo familiar:", familiares[1].edad);
console.log("5) Hobby favorito del cuarto familiar:", familiares[3].hobbies[2]);
console.log("6) Estado civil y mascota de la madre:", `${familiares[0].estado} - ${familiares[0].mascota}`);