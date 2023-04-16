import { url, canvasWidth as CANVASWIDTH, canvasHeight as CANVASHEIGHT} from "./configs/configs.js";
import {Graphics, IncorrectParameterException} from "./modules/Graphics.js";
import getTile from "./img/textures/getTile.js";

//$.ajaxSetup({async: false});

$(function () {
    let canvas = document.querySelector("canvas")
    let graphics = new Graphics(canvas);    

    canvas.width = CANVASWIDTH;
    canvas.height = CANVASHEIGHT;

    function animate () {
        window.requestAnimationFrame(animate);
        let tile = getTile("lava");
        graphics.drawSquare([0,0],70,"blue");
        graphics.drawPicture([70,0],"original","ico.bmp");
        graphics.drawCanvas([0,140], [100,100], tile);  
    }
    animate();
    
    function Mouselistener () {
        let isLastMouseEventDragging = false;
        $(canvas).click(function(event){
        })
        $(canvas).mousedown(function (event) {
            isLastMouseEventDragging = false;
        })
        $(canvas).mousemove(function (event) {
            isLastMouseEventDragging = false;
        })
        $(canvas).mouseup(function (event) {
        })  
    }
    Mouselistener();
})