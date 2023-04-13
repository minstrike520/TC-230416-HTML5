import {
    multiply2DVectors as multArr,
    addUp2DVectors as addArr,
    minus2DVectors as minusArr
} from "/static/modules/frontend/functions.js";



// pos一律儲存絕對位置
//size一律設為array [number, number]

export class Element {
    constructor (pos, size, drawingFunction, container, layer) {
        this.pos = pos;
        this.size = size;
        this.drawingFunction = drawingFunction;
        this.container = container;
        this.layer = layer;
        this.selected = false;
    }
    get bottomRight () {return addArr(this.pos,this.size)}
    get containerOffset() {
        return minusArr(this.pos, this.container.pos)
    }
    set posVariation([x,y]) {
        this.pos = addArr(this.pos,[x,y])
    }
    isContaining ([x,y]) {
        if (this.pos[0] < x && 
            x < this.bottomRight[0] && 
            this.pos[1] < y && 
            y < this.bottomRight[1]){
            return true
        }
        return false
    }
    draw (ctx) {
        this.drawingFunction(ctx);
    }
    update (ctx) { //default option
        this.draw(ctx);
    }
}