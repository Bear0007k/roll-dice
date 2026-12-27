const numDice=document.getElementById("num");
const text=document.getElementById("text");

function roll(){
    document.getElementById("die").replaceChildren();

    let val=Number(numDice.value);
    let count=val;

    for(let i=0; i<count; i++){
        let a=Math.floor(Math.random()*6)+1;
        createFace(a);
    }
}

function createFace(b){
    let newDiv=document.createElement("div");
    
    newDiv.classList.add("box");
    console.log(b);

    document.getElementById("die").appendChild(newDiv);


    let child=document.createElement("div");

    child.classList.add("dots");

    newDiv.appendChild(child);

    if(b==1){
        let pip=document.createElement("span");
        pip.classList.add("pip");
        pip.style.gridRow=2;
        pip.style.gridColumn=2;

        child.appendChild(pip);
    }
    else if(b==2){
        let pip=document.createElement("span");
        pip.classList.add("pip");
        pip.style.gridRow=1;
        pip.style.gridColumn=1;

        let pip2=document.createElement("span");
        pip2.classList.add("pip");
        pip2.style.gridRow=3;
        pip2.style.gridColumn=3;

        child.appendChild(pip);
        child.appendChild(pip2);
    }
    else if(b==3){
        let pip=document.createElement("span");
        pip.classList.add("pip");
        pip.style.gridRow=1;
        pip.style.gridColumn=1;

        let pip2=document.createElement("span");
        pip2.classList.add("pip");
        pip2.style.gridRow=2;
        pip2.style.gridColumn=2;


        let pip3=document.createElement("span");
        pip3.classList.add("pip");
        pip3.style.gridRow=3;
        pip3.style.gridColumn=3;

        child.appendChild(pip);
        child.appendChild(pip2);
        child.appendChild(pip3);
    }
    else if(b==4){
        let pip=document.createElement("span");
        pip.classList.add("pip");
        pip.style.gridRow=1;
        pip.style.gridColumn=1;

        let pip2=document.createElement("span");
        pip2.classList.add("pip");
        pip2.style.gridRow=1;
        pip2.style.gridColumn=3;

        let pip3=document.createElement("span");
        pip3.classList.add("pip");
        pip3.style.gridRow=3;
        pip3.style.gridColumn=1;

        let pip4=document.createElement("span");
        pip4.classList.add("pip");
        pip4.style.gridRow=3;
        pip4.style.gridColumn=3;

        child.appendChild(pip);
        child.appendChild(pip2);
        child.appendChild(pip3);
        child.appendChild(pip4);
    }

    else if(b==5){
        let pip=document.createElement("span");
        pip.classList.add("pip");
        pip.style.gridRow=1;
        pip.style.gridColumn=1;

        let pip2=document.createElement("span");
        pip2.classList.add("pip");
        pip2.style.gridRow=1;
        pip2.style.gridColumn=3;


        let pip3=document.createElement("span");
        pip3.classList.add("pip");
        pip3.style.gridRow=2;
        pip3.style.gridColumn=2;

        let pip4=document.createElement("span");
        pip4.classList.add("pip");
        pip4.style.gridRow=3;
        pip4.style.gridColumn=1;

        let pip5=document.createElement("span");
        pip5.classList.add("pip");
        pip5.style.gridRow=3;
        pip5.style.gridColumn=3;


        child.appendChild(pip);
        child.appendChild(pip2);
        child.appendChild(pip3);
        child.appendChild(pip4);
        child.appendChild(pip5);
    }

    else if(b==6){
        let pip=document.createElement("span");
        pip.classList.add("pip");
        pip.style.gridRow=1;
        pip.style.gridColumn=1;
        child.appendChild(pip);

        let pip2=document.createElement("span");
        pip2.classList.add("pip");
        pip2.style.gridRow=2;
        pip2.style.gridColumn=1;
        child.appendChild(pip2);

        let pip3=document.createElement("span");
        pip3.classList.add("pip");
        pip3.style.gridRow=3;
        pip3.style.gridColumn=1;
        child.appendChild(pip3);

        let pip4=document.createElement("span");
        pip4.classList.add("pip");
        pip4.style.gridRow=3;
        pip4.style.gridColumn=3;
        child.appendChild(pip4);

        let pip5=document.createElement("span");
        pip5.classList.add("pip");
        pip5.style.gridRow=2;
        pip5.style.gridColumn=3;
        child.appendChild(pip5);

        let pip6=document.createElement("span");
        pip6.classList.add("pip");
        pip6.style.gridRow=1;
        pip6.style.gridColumn=3;
        child.appendChild(pip6);
    }
}