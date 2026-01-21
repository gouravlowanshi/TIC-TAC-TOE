let box1 = document.querySelector(".box1");
let box2 = document.querySelector(".box2");
let box3 = document.querySelector(".box3");
let box4 = document.querySelector(".box4");
let box5 = document.querySelector(".box5");
let box6 = document.querySelector(".box6");
let box7 = document.querySelector(".box7");
let box8 = document.querySelector(".box8");
let box9 = document.querySelector(".box9");
let answer = document.querySelector(".answer");
let turn = "O";
let box = document.querySelectorAll(".box");
for(let i =0; i<box.length; i++){
box[i].addEventListener("click", function(){
    if(box[i].innerText===""){
        box[i].innerText= turn;
        if(turn==="O"){
            turn="X";
        }else{
            turn="O";
        }
        if( box1.innerText ==="O" && box2.innerText==="O" && box3.innerText === "O" 
            || box1.innerText ==="O" && box4.innerText==="O" && box7.innerText === "O"
            || box1.innerText ==="O" && box5.innerText==="O" && box9.innerText === "O"
            || box7.innerText ==="O" && box8.innerText==="O" && box9.innerText === "O"
            || box3.innerText ==="O" && box6.innerText==="O" && box9.innerText === "O"
            || box4.innerText ==="O" && box5.innerText==="O" && box6.innerText === "O"
            || box2.innerText ==="O" && box5.innerText==="O" && box8.innerText === "O"
            ||box3.innerText ==="O" && box5.innerText==="O" && box7.innerText === "O"
        ){
            answer.innerText = "O wins!";
            return;
        }else{
            if( box1.innerText ==="X" && box2.innerText==="X" && box3.innerText === "X" 
            || box1.innerText ==="X" && box4.innerText==="X" && box7.innerText === "X"
            || box1.innerText ==="X" && box5.innerText==="X" && box9.innerText === "X"
            || box7.innerText ==="X" && box8.innerText==="X" && box9.innerText === "X"
            || box3.innerText ==="X" && box6.innerText==="X" && box9.innerText === "X"
            || box4.innerText ==="X" && box5.innerText==="X" && box6.innerText === "X"
            || box2.innerText ==="X" && box5.innerText==="X" && box8.innerText === "X"
            ||box3.innerText ==="X" && box5.innerText==="X" && box7.innerText === "X"){
                answer.innerText = "X wins!";
                return;
            }else{
                  // draw check
            let isDraw = true;
            for(let j = 0; j < box.length; j++){
                if(box[j].innerText === ""){
                    isDraw = false;
                    break;
                }
            }

            if(isDraw){
                answer.innerText = "Draw!";
                setTimeout(function(){
                    location.reload();
                },1000);
            }
            }
        
        }
        
    }
});
}
