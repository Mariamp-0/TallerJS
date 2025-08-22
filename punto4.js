// 4. Operadores, Condicionales, Ciclos y Excepciones

// Ejercicio 4.1

let numero = 10;
let texto = "10";

console.log(numero === texto); //estricta

console.log(numero == texto); //no estricta

//Explicación:

//La primera comparación con tres iguales (===) es una comparación estricta y
//compara el valor y el tipo de dato. A pesar que son el mismo valor, sus tipos 
//de datos son diferentes por lo que el resultado es false. 

// La segunda comparación con dos iguales (==) es no estricta y solo tiene en cuenta 
// el valor. Antes de comparar, realiza coerción de tipos convirtiendo el string "10" 
// a número, por lo que ambos valores quedan como 10 (number) dando como resultado true. 





// Ejercicio 4.2

let i = 7;

if (i % 2 === 0 ) {
    console.log("El número " + i + " es par")
} else {
    console.log("El número " + i + " es impar")
};




// Ejercicio 4.3

for (let j = 1; j < 6; j++ ) {
    console.log("Numero: " + j)
};



// Ejercicio 4.4

try {
    throw new Error("Este es el error")
    
} catch(error) {
    console.log("Algo salió mal:", error.message);
    console.log("¡Estamos trabajando en ello!") 
};
