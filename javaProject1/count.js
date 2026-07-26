let count=0;

countincrease=document.getElementById("mybutton1").onclick=function(){
    count++;
   document.getElementById("mylabel").textContent=count;
    

}
countdecrease=document.getElementById("mybutton2").onclick=function(){
    count--;
   document.getElementById("mylabel").textContent=count;
}

countreset=document.getElementById("mybutton3").onclick=function(){
    count=0;
   document.getElementById("mylabel").textContent=count;
}
