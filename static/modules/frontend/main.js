import { 
    url,
    stageInitPos,
    canvasHeight as CANVASHEIGHT,
    canvasWidth as CANVASWIDTH
} from "./stages/configs.js";
import { selectHandler, moveHandler } from "./eventHandlers/onclick.js";
import { Stage } from "./classes/stage.js";
import { itemPoped } from "./modules/frontend/functions.js";

let clientControllingSpriteIndex = 0;

$(function(){
    let socket = io.connect(); 
    let canvas = document.querySelector("canvas")
        canvas.width = CANVASWIDTH;
        canvas.height = CANVASHEIGHT;
    let ctx = canvas.getContext('2d');
    
    function gameStart () {
        let stage = undefined;
        $(canvas).click(function(event) {
            selectedOne = stage.click([event.offsetX,event.offsetY]);
            if (selectedOne === stage && oneReadyToMove)
                requsetPlayerMovement(
                    stage.players.indexOf(oneReadyToMove), 
                    stage.gridLocationOf([offsetX,offsetY])
                );
        })
    }
    socket.on("gameStart", gameStart())
    socket.on("gameOver", function () {
        socket.off("")
    })
})