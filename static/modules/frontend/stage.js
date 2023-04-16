//stage也不儲存網格大小，那個留給camera
import { tileDict } from "./tileDict";
import { tileSize } from "./configs";

export class Stage {
    constructor(gridMap) {
        this.grids = [];
        this.tileSize = tileSize;
        this.pos = [0,0];
        
        for (let yTile of gridMap) {
            this.grids[yTile] = [];
            for (let xTile of yTile) {
                this.grids[yTile][xTile] = 
                    tileDict(gridMap[yTile][xTile])(xTile,yTile)
            }
        }
    }
    get size(){
        return [this.grids[0].length, this.grids.length]
    }
    drawingFunction(ctx,size) {
        for (grids)
    }
}