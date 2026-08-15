let boxes = document.querySelectorAll(".inner");
let reset = document.querySelector(".reset_btn");
let winner_msg = document.querySelector(".msg_winner");
let popup = document.querySelector(".popup");
let close_btn = document.querySelector(".close_btn");


let turnO = true;//at start turn of O
let win_patterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

//on click of btn write X or O
boxes.forEach((inner) => {
    inner.addEventListener("click", () => {
        if (turnO === true) {
            // console.log("O");
            inner.innerText = "O";//here we have to write class name
            turnO = false;
        }
        else {
            // console.log("X");
            inner.innerText = "X";//here we have to write class name
            turnO = true;
        }
        inner.disabled = true;//for if btn is clicked 2nd time there is no change

        checkWinner();
    });
});

//once one player is win then disable all buttons
let disable_buttons = () => {
    for (let i of boxes) {
        i.disabled = true;
    }
}

//for reset of game(enable all buttons)
let enable_buttons = () => {
    for (let i of boxes) {
        i.innerText = "";
        i.disabled = false;
    }
}
let reset_game = () => {
    turnO = true;
    winner_msg.classList.add("hide");
    enable_buttons();
}

//for reset of game
reset.addEventListener("click", reset_game);

//for checking values entered by user on boxes
let checkWinner = () => {
    for (let i of win_patterns) {
        // console.log(i[0],i[1],i[2]);//index values
        //for X or O onthat box
        // console.log(boxes[i[0]].innerText,boxes[i[1]].innerText, boxes[i[2]].innerText);
        let position1 = boxes[i[0]].innerText;
        let position2 = boxes[i[1]].innerText;
        let position3 = boxes[i[2]].innerText;
        if (position1 != "" && position2 != "" && position3 != "") {
            if (position1 === position2 && position2 === position3) {
                disable_buttons();
                console.log("winner", position1);
                winner_msg.classList.remove("hide");
                popup.classList.remove("hide");
                winner_msg.innerText = `Congrats, Winner is ${position1}`;
            }
        }
    }
}

//for popup feature --> 
close_btn.addEventListener("click", () => {
    popup.classList.add("hide");
})