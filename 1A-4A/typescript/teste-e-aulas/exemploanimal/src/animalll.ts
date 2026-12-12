export default class Animal {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    makesound(){
        console.log("som generico");
    }
    
}

export class Cachorro extends Animal {
    makesound(){
        console.log("som generico");
    }
    }

