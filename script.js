var btn =document.querySelector("button");
   
btn.addEventListener("click",function(){
    var red=Math.floor(Math.random()*255);
    var green=Math.floor(Math.random()*255);
    var blue=Math.floor(Math.random()*255);
    document.querySelector(".frame").style.backgroundColor= `rgb(${red},${green},${blue})`;
})

