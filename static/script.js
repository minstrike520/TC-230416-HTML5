import { url, canvasWidth as CANVASWIDTH, canvasHeight as CANVASHEIGHT} from "./configs/configs.js";
import { Graphics } from "./modules/Graphics.js";

$.ajaxSetup({async: false});

$(function () {
    let canvas = document.querySelector("canvas")
    let graphics = new Graphics(canvas);    

    canvas.width = CANVASWIDTH;
    canvas.height = CANVASHEIGHT;

    let isLastMouseEventDragging = false;

    function animate () {
        window.requestAnimationFrame(animate);
        graphics.drawSquare([0,0],70,"blue");
        graphics.drawPicture([70,0],"original","ico.bmp")
    }
    animate();
    
    function Mouselistener () {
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