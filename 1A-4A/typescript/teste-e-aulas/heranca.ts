class Animal {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    makeSound(): void {
        console.log("Som genérico de animal");
    }

    getInfo(): string {
        return `${this.name} tem ${this.age} anos`;
    }
}

class Cachorro extends Animal {
    breed: string;

    constructor(name: string, age: number, breed: string) {
        super(name, age);
        this.breed = breed;
    }

    makeSound(): void {
        console.log("Au au!");
    }

    getInfo(): string {
        return `${super.getInfo()} e é da raça ${this.breed}`;
    }
}
const animal = new Animal("Genérico", 5);
console.log(animal.getInfo());
animal.makeSound();

const cachorro = new Cachorro("Rex", 3, "Labrador");
console.log(cachorro.getInfo());
cachorro.makeSound();