// 7. Arrays

// Ejercicio 7.1 (Mutables)

let frutas = ["Manzana","Banana"]
console.log("Arreglo inicial: " + frutas)

frutas.push("Naranja")
console.log("Arreglo con nueva fruta: " + frutas)

frutas.pop()
console.log("Arreglo final: " + frutas)



// Ejercicio 7.2 (Inmutables)


let numeros = [1,2,3]

let numerosMultiplicados = numeros.map((numero) => numero * 2);

console.log("Números multiplicados por 2: " , numerosMultiplicados);

let numerosMayores = numeros.filter((numero => numero > 1));

console.log("Número mayores a uno: " , numerosMayores);




// Ejercicio 7.3 (Iteración):

// Usa forEach() para iterar sobre el array frutas y mostrar cada fruta en la consola.

frutas.forEach((fruta => {
    console.log("Esta fruta es: ", fruta)
}));


// Usa find() para encontrar la fruta que sea "Banana".

let encontrarFruta = frutas.find((fruta) => fruta === "Banana")
console.log("Fruta encontrada: " , encontrarFruta);



// Usa findIndex() para encontrar el índice de la fruta "Manzana".

let encontrarIndex = frutas.findIndex((fruta) => fruta === "Manzana")
console.log("El indíce de la manzana es: ", encontrarIndex)