
// 8. Objetos y Clases


// Ejercicio 8.1 

let libro = {

    titulo: "Las bellas durmientes", 
    autor: "Stephen King",
    mostrarInfo: function() {
        console.log(`El titulo del libro es ${this.titulo} y su autor es ${this.autor}`)
    }
};

libro.mostrarInfo();


// Ejercicio 8.2 (Clases)



class Animal {
    constructor(nombre) {
        this.nombre = nombre
    }

    saludar() {
        return `Hola, mi nombre es ${this.nombre}`
    }
}

let gato = new Animal("Neko");

console.log(gato.saludar()); //instancia



// Ejercicio 8.3 (Herencia de Clases)

class Perro extends Animal {
    constructor(nombre,raza) {
        super(nombre)
        this.raza = raza
    }

    razaPerro() {
        return `, mi raza es ${this.raza}`
    }
}

let miPerro = new Perro("Ares","Doberman");

console.log(miPerro.saludar(),miPerro.razaPerro());
