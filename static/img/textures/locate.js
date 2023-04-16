import textureMap from "./textureMap.js";

export default function (tileName) {
    for (let row in textureMap) {
        row = Number(row);
        for (let col in textureMap[0]) {
            col = Number(col);
            if (textureMap[row][col] === tileName) {
                return [row,col];
            }
        }
    }
    return undefined
}