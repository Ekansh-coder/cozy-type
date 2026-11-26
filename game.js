const canvas = document.getElementById("screen");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

ctx.fillStyle = "white"
ctx.font = "28px monospace"
ctx.fillText("ekansh test 123",100,100)