export class MoveCounter {
    constructor(){
        this.count = 0;
    }

    increase(){
        this.count += 1;
    }
    
    reset(){
        this.count = 0;
    }
}