const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
canvas.width = 400;
canvas.height = 200;
context.fillRect(300, 50, 50, 50);
context.fillStyle ='green'
// context.beginPath()
// context.moveTo(0, 0)
// context.lineTo(100, 100)
// context.lineTo(100, 200)
// context.lineTo(0,0)
// context.stroke()

context.arc(50, 50, 50, 0, Math.PI, true)
context.stroke();
context.fillStyle = "yellow"; 
context.fill();

function Clear() {
    context.clearRect(0, 0, canvas.width, canvas.height);
}

document.addEventListener("keydown", (event) =>{
    if(event.key==="Delete")
    {
        Clear()
    }
})

document.addEventListener("mousedown", (event) => {
    context.fillRect(event.clientX, event.clientY, 50, 50)
})