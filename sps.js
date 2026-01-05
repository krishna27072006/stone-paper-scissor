let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userpara=document.querySelector("#user-score");
const comppara=document.querySelector("#comp-score")


const gencomputer=()=>{
    const options=["rock","paper","scissors"]
    const ri=Math.floor(Math.random()*3);
    return options[ri];
}

const drawgame=()=>{
    console.log("game was draw");
    msg.innerText="drawwww!";
    msg.style.backgroundColor="#081b31"
    

}
const showwinner=(userwin,userchoice,compchoice)=>{
    if(userwin){
        userscore++;
        userpara.innerText=userscore
        console.log("You win!!")
        msg.innerText=`You win! your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green"
    }else  {
        compscore++;
        comppara.innerText=compscore;
        console.log("you lose.")
        msg.innerText=`You losee comp ${compchoice} beats your ${userchoice}`;;
        msg.style.backgroundColor="red"


    }

}

const playgame=(userchoice)=>{
    console.log("user choice =",userchoice)
    const compchoice=gencomputer();
    console.log("com choice =",compchoice);

    if(userchoice===compchoice){
        drawgame();

    }else{
        let userwin =true;
        if(userchoice==="rock"){
            userwin=compchoice==="paper"? false :true;

        }else if(userchoice==="paper"){
            userwin=compchoice==="scissors"? false :true;

        }else if(userchoice==="scissors"){
            userwin=compchoice==="rock"? false :true;

        }
        showwinner(userwin,userchoice,compchoice);
    }




}

choices.forEach((choice) =>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id")
        playgame(userchoice);

    });

} )

