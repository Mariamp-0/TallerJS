// 6. Scope y Contextos
// Ejercicio 6.1

let variableGlobal = "Global";

function verScope() {

    let variableLocal = "Local"
    console.log("Es la variable " + variableGlobal)
    console.log("Es la variable " + variableLocal)
};

verScope();

console.log("Es la variable " + variableGlobal + " fuera de la función")
// console.log("Es la variable " + variableLocal + " fuera de la función") //ReferenceError


//Explicación:
//La variableGlobal está declarada en el ámbito global por lo que se puede acceder a ella desde cualquier parte del programa,
//tanto dentro como fuera de la función. En cambio, variableLocal está declarada dentro de la función, es decir, solo
//existe mientras la función se ejecuta. Por esta razón, dentro de la función se pueden usar ambas variables sin problema, pero
//fuera de la función solo es posible acceder a variableGlobal. Si se accede a variableLocal fuera de la función se 
//produce un ReferenceError porque su alcance está limitado únicamente a la función donde fue declarada.




// Ejercicio 6.2


const coche = {
    marca: "Renault" ,
    mostrarMarca: function () {
        console.log("La marca del coche es " + this.marca)
    }
};

coche.mostrarMarca();

//Explicación: 
//En este caso, this se refiere al propio objeto coche.Dentro del método mostrarMarca, 
// usar this.marca permite acceder a la propiedad marca del mismo objeto.
//Por eso, cuando se llama a coche.mostrarMarca() muestra "Renault". 