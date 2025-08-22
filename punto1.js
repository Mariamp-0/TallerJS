// 1.Tipos de variables

//Ejercicio 1.1

var nombre = "Maria Paula" ;
console.log(nombre);

nombre = "Daniela";
console.log(nombre)





// Ejercicio 1.2: 

const nombre_dos = "Maria Paula";  
console.log(nombre_dos);

nombre_dos = "Daniela";
console.log(nombre)

// Explicación:
// Las variables declaradas con const no pueden ser reasignadas, ya que su referencia en 
// memoria permanece fija desde que son creadas. Al intentar reasignarlas, se produce un 
// error de tipo Assignment to constant variable.




//Ejercicio 1.3

if (false) {
    let edad = 20
};

console.log(edad)

// Explicación:
// El resultado de este código es un ReferenceError, ya que la variable edad no está declarada
// en el ámbito actual. Esto ocurre porque las variables definidas con let no son globales, sino
// que tienen un scope de bloque. En este caso, edad solo existe dentro de la condición del if y 
// al intentar acceder a ella desde fuera, el código no la reconoce porque está limitada exclusivamente
// al bloque donde fue declarada.




