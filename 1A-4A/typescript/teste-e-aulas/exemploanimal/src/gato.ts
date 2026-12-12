import Animal from "./animalll.ts"; //importação que é default

export class Gato extends Animal {
    makesound(){
        console.log("miau");
    }
}