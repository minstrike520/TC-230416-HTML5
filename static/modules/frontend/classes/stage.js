import { Element } from "./element";
import { drawer } from "./spriteDrawer";
import { itemPoped } from "../functions";
import { minus2DVectors as minusArr } from "../functions";

export class Stage extends Element{
    constructor (pos,size,drawingFunction,drawSelected,gridMap,tileSize,items) {
        super(pos, size, drawingFunction, undefined, -1);
        this.drawSelected =drawSelected;
        this.gridMap =gridMap;
        this.tileSize =tileSize;
        this.items = items;
        this.players = [];
        this.dragging = [undefined,undefined];
        this.dragged = false;
    }
    get elements () {return [].concat(this.players,this.items)}
    get oneReadyToMove () {
        for (let e of this.players)
            if (e.readyToMove) return e;
        return undefined;
    }
    oneContaining([x,y]) {
        let oneContaining = undefined;
        for (let e of this.elements) 
            if (
                (e.isContaining([x,y])) &&
                (e.layer >= oneContaining.layer)
            )
                oneContaining = e;
        if ( !e && this.isContaining([x,y]) ) oneContaining = this;
        return oneContaining; 
    }
    click ([x,y]) {
        let selectedOne = this.oneContaining([offsetX,offsetY]);
        let notCilcked;
        if (selectedOne) {
            selectedOne.selected = true;
            notCilcked = itemPoped(this.elements, selectedOne);
        } else {
            notCilcked = this.elements;
        }
        for (let e of notCilcked) e.selected = false
        return selectedOne
    }
    
    

    set posOfAll ([x,y]) {
        let posVariation = minusArr([x,y],this.pos);
        for (let e of this.elements) {
            if (e.dragged) continue;
            e.posVariation = posVariation;
        }
        this.pos = [x,y];
    }
    gridLocationOf ([x,y]) {
        let relPos = minusArr([x,y], this.pos)
        return [
            parseInt(relPos[0]/this.tileSize), 
            parseInt(relPos[1]/this.tileSize)
        ]
    }
    hold ([x,y]) {
        this.dragging = minusArr([x,y], this.pos);
        this.dragged = true;
    }
    release () {
        if (!this.dragged) return;
        this.dragging = [undefined,undefined];
        this.dragged = false;
    }
    drag ([x,y]) {
        if (!this.dragged) throw new Error("Warn: Not Dragged But Trying To Drag")
        this.posOfAll = minusArr([x,y],this.dragging)
        
    }
    update (ctx) {
        if (this.selected) this.drawSelected(ctx);
        this.draw(ctx);
        for (let e of this.elements) e.update(ctx);
    }
    
}