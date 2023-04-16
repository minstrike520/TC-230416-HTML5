import { url, canvasWidth as CANVASWIDTH, canvasHeight as CANVASHEIGHT} from "./modules/frontend/configs.js";

$.ajaxSetup({async: false});

$(function () {
    var socket = io.connect(); 
    var canvas = document.querySelector("canvas");
    var ctx = canvas.getContext('2d');

    canvas.width = CANVASWIDTH;
    canvas.height = CANVASHEIGHT;

    let isLastMouseEventDragging = false;

    function animate () {
        window.requestAnimationFrame(animate);
        ctx.fillStyle = "red";
        ctx.fillRect(0,0,50,50);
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