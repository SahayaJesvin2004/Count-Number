const mycheckbox=document.getElementById("checkbox");
const myvisa=document.getElementById("visa");
const mymaster=document.getElementById("master");
const mypaypal=document.getElementById("paypal");

const submit=document.getElementById("submit");
const myresult=document.getElementById("paysub");
const mypayresult=document.getElementById("payresult");


submit.onclick=function(){
    if(mycheckbox.checked){
        myresult.textContent="you are subscribe";
    }
    else{
        myresult.textContent="you are not subscribe";
    }
    if (myvisa.checked){
        mypayresult.textContent='you are playing with visa';
    }
        else if(mymaster.checked){
        mypayresult.textContent='you are playing with master';
        }
    else{
        mypayresult.textContent='you select paypal'
    }
    
}       

