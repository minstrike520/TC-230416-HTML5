export let drawer = {
    player: {
        default: function (ctx,pos,size) {
            ctx.fillStyle = "red";
            ctx.fillRect(pos[0],pos[1],size[0],size[1])
        }
    },
    moving: function (ctx, pos, size) {
        ctx.fillStyle = "cyan";
            ctx.fillRect(pos[0],pos[1],size[0],size[1])
    },
    selected: function (ctx, pos, size) {
        ctx.fillStyle = "blue";
            ctx.fillRect(pos[0],pos[1],size[0],size[1])
    },
    background: function (ctx,pos,gridMap, tileSize) {
        let gridY = 0;
        for (let gridLine of gridMap) {
            let gridX = 0;
            for (let grid of gridLine) {
                ctx.fillStyle = this.tileDict[grid];
                ctx.fillRect(
                    this.posX + gridX*TILESIZE,
                    this.posY + gridY*TILESIZE,
                    TILESIZE,
                    TILESIZE)
                gridX += 1;
            }
            gridY += 1;
        } 
    }
}
export const player = {
    default: function (ctx,pos,size) {
        ctx.fillStyle = "red";
        ctx.fillRect(pos[0],pos[1],size[0],size[1])
    },
    moving: function (ctx, pos, size) {
        ctx.fillStyle = "cyan";
            ctx.fillRect(pos[0],pos[1],size[0],size[1])
    },
    selected: function (ctx, pos, size) {
        ctx.fillStyle = "blue";
            ctx.fillRect(pos[0],pos[1],size[0],size[1])
    }
}
export function background (ctx,pos,gridMap, tileSize) {
    let gridY = 0;
    for (let gridLine of gridMap) {
        let gridX = 0;
        for (let grid of gridLine) {
            ctx.fillStyle = this.tileDict[grid];
            ctx.fillRect(
                this.posX + gridX*TILESIZE,
                this.posY + gridY*TILESIZE,
                TILESIZE,
                TILESIZE)
            gridX += 1;
        }
        gridY += 1;
    } 
}