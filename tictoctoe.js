let boxes = document.querySelectorAll('.box');
let resetBtn=document.querySelector('#Reset')

let turn0 = true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

boxes.forEach(function(box){
  box.addEventListener('click',()=>{
    if (turn0){
        box.innerText='O';
        turn0=false;
    }
    else{
        box.innerText='X';
        turn0=true;
    }
    box.disabled=true;
    checkwinner();
  });
});

const checkwinner = () => {
    let winnerFound = false;  // ✅ reset each time we check

    // check for winner
    for (let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== ""){
            if (pos1val === pos2val && pos2val === pos3val){
                let p = document.querySelector('#msg');
                p.innerHTML = `🎉 The winner is ${pos1val}`;
                winnerFound = true;
                boxes.forEach(b => b.disabled = true);
                return;   // stop here if winner found
            }
        }
    }

    // ✅ if no winner, check for draw
    let allFilled = true;
    boxes.forEach(b => {
        if (b.innerText === "") {
            allFilled = false;
        }
    });

    if (!winnerFound && allFilled) {
        document.querySelector('#msg').innerHTML = "😐 It's a Draw!";
        boxes.forEach(b => b.disabled = true);
    }
};
 resetBtn.addEventListener('click', ()=>{
      boxes.forEach(b => {
        b.innerText = "";
        b.disabled = false;
      });
      turn0 = true;        // reset turn to O
       document.querySelector('#msg').innerHTML = "";   // clear message
    });
