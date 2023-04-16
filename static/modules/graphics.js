const imgs = "/static/img/";

export default class Graphics {
    constructor(canvas) {
        this.ctx = canvas.getContext('2d');
        this.imgs = imgs;
    }
    drawSquare (pos, size, color) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(pos[0],pos[1],size,size);
    }
    drawPicture (pos, size, fileName) {
        let img = document.createElement("img");
        img.src = imgs+fileName;
        if (size === "original") {
            this.ctx.drawImage(img,pos[0],pos[1]);
        }
        this.ctx.drawImage(img,pos[0],pos[1],size[0],size[1]);
    }
}