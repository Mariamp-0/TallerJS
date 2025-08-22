// 3. Conversión de Tipos (Implícita y Explícita)

// Ejercicio 3.1 (Implícita)

let numero1 = 10;
let numero2 = "5";

const suma = numero1 + numero2;
const producto = numero1 * numero2;

console.log(suma);
//Resultado: "105" (string) ---- En JavaScript, el operador + sirve para concatenar strings y 
//para operar números. En este caso, como numero2 es un string, convierte numero1 también a 
//string y concatena ambos valores. El resultado es un string.


console.log(producto);
//Resultado: 50 (number) ---- En JavaScript, el operador * solo existe para los números, así que 
//automaticamente convierte numero2 a number y realiza el producto entre ambos valores. El resultado
//es un número. 





// // Ejercicio 3.2 (Explícita)

// Usa String() para convertir el número 25 a un string.

let numberoAstring = 25;
console.log(typeof(numberoAstring));

numberoAstring = String(numberoAstring);
console.log(numberoAstring);

console.log(typeof(numberoAstring)); //string


// Usa Number() para convertir el string "100" a un número.

let stringAnumero = "100";
console.log(typeof(stringAnumero));

stringAnumero = Number(stringAnumero);
console.log(stringAnumero);

console.log(typeof(stringAnumero)); //number



// Usa Boolean() para convertir el string vacío "" y el string "hola" a booleanos.

let vacio = "";
console.log(typeof(vacio)); //string

vacio = Boolean(vacio);
console.log(vacio);

console.log(typeof(vacio)); //boolean



let string = "hola";
console.log(typeof(string)); //string

string = Boolean(string);
console.log(string);

console.log(typeof(string)) //boolean



