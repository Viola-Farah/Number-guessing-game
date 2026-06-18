let num=Math.floor((Math.random()*100)+1);
let guess=document.querySelector('#num');
let sub=document.querySelector('.sub');
sub.onclick=function(){
    if(Number(guess.value)>num){
        let p=document.createElement("p");
        p.textContent='Lower';
        document.body.appendChild(p);
    }
    else if(Number(guess.value)<num){
        let p=document.createElement("p");
        p.textContent='Higher';
        document.body.appendChild(p);
    }
    else {
        let h=document.createElement("h1");
        h.textContent='You Win!!!';
        document.body.appendChild(h);
    }
}