// Crear un array llamado who con 4 sujetos que pueden iniciar una excusa
const who = ["Mi perro", "Mi vecino", "Mi jefe", "Mi amigo"];
// Crear un array llamado action con acciones en pasado que puedan formar parte de una excusa
const action = ["se comió", "rompió", "perdió", "olvidó"];
// Crear un array llamado what con objetos o situaciones de la excusa       
const what = ["mi tarea", "la ventana", "mi libro", "mi cumpleaños"];
// Crear un array llamado when con referencias de tiempo como hoy, ayer, esta mañana
const when = ["hoy", "ayer", "esta mañana", "anoche"];
// Obtener un valor aleatorio del array who usando Math.random y Math.floor
const randomWho = who[Math.floor(Math.random() * who.length)];
const randomAction = action[Math.floor(Math.random() * action.length)];
const randomWhat = what[Math.floor(Math.random() * what.length)];
const randomWhen = when[Math.floor(Math.random() * when.length)];
// Concatenar los valores aleatorios en una sola frase y guardarla en una variable llamada excuse
const excuse = `${randomWho} ${randomWhat} ${randomWhen}.`;
// Imprimir la variable excuse en la consola con console.log
console.log(excuse);