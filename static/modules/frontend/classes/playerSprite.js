import { Element } from "./element";
import { drawer } from "./spriteDrawer";

drawer.player[playerType]

export class PlayerSprite extends Element {
    constructor (pos,size,drawingFunction,container,layer,id,playerType,drawMoving,drawSelected,) {
        super   (pos,size,drawingFunction,container,layer);
        this.id = id;
        this.playerType =playerType;
        this.drawingFunction = drawingFunction;
        this.drawMoving = drawMoving;
        this.drawSelected = drawSelected;
        this.readyToMove = false;
    }
    toggleMoving () {
        this.readyToMove = (this.readyToMove) ? (false) : (true)
    }
    get selected () {
        return this._selected
    }
    set selected (bool) {
        if (bool) this.toggleMoving();
        else this.readyToMove = false;
        this._selected = bool;
    }
    update (ctx) {
        if (this.selected) {
            if (this.readyToMove) f = this.drawMoving;
            else f = this.drawSelected;
            f(ctx,this.pos,this.size);
        }
        this.draw(ctx,this.pos,this.size);
    }

}