// age=20;
// if (age>=20)
//    console.log("you are elligile");
// else
//     console.log("not elligiblle");

const mytext=document.getElementById("text");
const submit=document.getElementById("button");
const display=document.getElementById("myh5");

submit.onclick=function(){
    age=mytext.value;
age=Number(age);
    
if(age>=19){
    display.textContent ="you are eligiblr in age" ;
}
else if (age<=0){
    display.textContent=" you age cannot be under 0" ;

}
else if(age>=100){
    display.textContent ="you age too late" 
}
else{
    display.textContent ="you are not eigible" 
}

}


