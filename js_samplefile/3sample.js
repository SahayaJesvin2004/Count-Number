// creat a radom number



const mybutton=document.getElementById("roll");
const myh2=document.getElementById("myh2");
const min=10;
const max=60;

let randomnum

mybutton.onclick=function(){
    randomnum=Math.floor(Math.random() * (max - min + 1)) + min;
    myh2.textContent=randomnum;
}