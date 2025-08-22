
const nombre = window.prompt("Ingrese su nombre");
let edad = Number(window.prompt("Ingrese su edad"));
const ocupacion = (window.prompt("Ingrese su ocupación"));
let confirmar = Number(window.prompt("ingrese de nuevo su edad"));
if (confirmar === edad) {
    console.log("Edad confirmada");
}else{
    console.log("Edad incorrecta");
   
}
if (edad >= 18) {
    console.log("Eres mayor de edad");
}else{
    alert("Eres menor de edad");
    throw new Error("Eres menor de edad");
    //este throw new erro sirve para de alguna manera parar el programa y mostrar el error y que este no llegue al console.log
}
console.log("Mi nombre es " + nombre + ", tengo " + edad + " años y soy " + ocupacion);

function crearPerfil (nombre, edad, ocupacion) {
    let perfil = {
        nombre: nombre,
        edad: edad,
        ocupacion: ocupacion
    };
    if (nombre === "") {
        throw new Error("El nombre no puede estar vacío");
    }
    else {
     console.log("Hola " + nombre + ", tienes " + edad + " años y eres un/a " + ocupacion);
}}
console.log( crearPerfil(nombre, edad, ocupacion) );


let hobbies = []; 

for (let i = 0; i < 3; i++) {
    let hobby = window.prompt("Ingrese tres hobbies "); 
    hobbies.push(hobby); 
}

hobbies.forEach(element => {
    console.log(element);
    
});

