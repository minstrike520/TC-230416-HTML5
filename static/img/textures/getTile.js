import tilePixel from "./tilePixel.js";
import locate from "./locate.js";
const textureSrc = "/static/img/textures/texture.png"

export default function (tileName) {
    var canvas = document.createElement("canvas");
    canvas.width = tilePixel;
    canvas.height = tilePixel;
    var ctx = canvas.getContext("2d");
    var img = document.createElement("img");
        img.src = textureSrc;
    let location = locate(tileName);
    if (!location) return undefined;
    let pointer = [
        location[0]*tilePixel,
        location[1]*tilePixel
    ];
    ctx.drawImage(img,
        pointer[1],pointer[0],
        tilePixel, tilePixel,
        0,0,
        tilePixel, tilePixel
    );
    return canvas;
}
