let direccion = new Direccion(1, "41500", "Sevilla", "Mairena del Alcor", "Sevilla");

let alumno = new Alumno("156J", "Paco", "Lopez", "2000-01-01", direccion);

let profesor = new Profesor("789B", "Vladi", "Rico", "600111111", 1300.5);

let asignatura = new Asignatura("PROG", "Aprende a programar", 192, profesor);

let matricula = new Matricula(alumno, asignatura, 5, 8, 9.4);

console.log(alumno);
console.log(JSON.stringify(matricula));
