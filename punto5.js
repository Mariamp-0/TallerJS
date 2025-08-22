// 5. Funciones y Arrow Functions

// Ejercicio 5.1

function multiplicar(i,j) {

    return i * j
  
};

let resultado = multiplicar(3,4);

console.log("El resultado del producto es: " + resultado);



// Ejercicio 5.2

let producto = (x,y) => x * y ;

console.log("El resultado del producto usando arrow function es: " + producto(3,5));



// Ejercicio 5.3

const saludar = () => {return "¡Hola a todos!"};

console.log(saludar())
