const rockBtn = document.querySelector('.rock-btn')
const paperBtn = document.querySelector('.paper-btn')
const scissorsBtn = document.querySelector('.scissors-btn')
const userHandIcon = document.querySelector('.user.hand-icon')
const computerHandIcon = document.querySelector('.computer.hand-icon')
const result = document.querySelector('.result');
const userScore = document.querySelector('.user-score')
const computerScore = document.querySelector('.computer-score')

const rockIcon = '✊';
const paperIcon = '🤚';
const scissorsIcon = '✌️';
const iconList = [rockIcon, paperIcon, scissorsIcon];

rockBtn.addEventListener('click',() => {
    console.log('rock');
    result.innerText ="";
    userHandIcon.innerText = '🤜';
    computerHandIcon.innerText = '🤛';
    userHandIcon.classList.add('shakeUserHands')
    computerHandIcon.classList.add('shakeComputerHands')
    setTimeout(() =>{
    userHandIcon.classList.remove('shakeUserHands')
    computerHandIcon.classList.remove('shakeComputerHands')
    userHandIcon.innerText = rockIcon;

    const computerChoice = Math.floor(Math.random()*3)
    computerHandIcon.innerText = iconList[computerChoice];

    if(userHandIcon.innerText === computerHandIcon.innerText)
    {
        result.innerText = 'Draw';
    }
    else if(computerHandIcon.innerText === scissorsIcon)
    {
        result.innerText = "you won!!";
        userScore.innerText = +userScore.innerText + 1;
    }
    else{
        result.innerText = "computer won!!"
        computerScore.innerText = +computerScore.innerText + 1;
    }
    //if(computerChoice ==0)
    //{
    //    computerHandIcon.innerText=rockIcon;
    //}
    //else if(computerChoice==1)
    //{
    //    computerHandIcon.innerText=paperIcon;
    //}
    //else{
    //    computerHandIcon.innerText=scissorsIcon;
    //}
    },1500);
})

paperBtn.addEventListener('click',() => {
    console.log('paper');
    result.innerText ="";
     userHandIcon.innerText = '🤜';
    computerHandIcon.innerText = '🤛';
    userHandIcon.classList.add('shakeUserHands')
    computerHandIcon.classList.add('shakeComputerHands')
    setTimeout(function(){
    userHandIcon.classList.remove('shakeUserHands')
    computerHandIcon.classList.remove('shakeComputerHands')
    userHandIcon.innerText = paperIcon;

    const computerChoice = Math.floor(Math.random()*3)
    computerHandIcon.innerText = iconList[computerChoice];

    if(userHandIcon.innerText===computerHandIcon.innerText)
    {
        result.innerText = "Draw"
    }
   else if(computerHandIcon.innerText===scissorsIcon)
   {
        result.innerText = "computer Won!!"
        computerScore.innerText = +computerScore.innerText + 1;

   }
   else{
        result.innerText = "You Won!!"
        userScore.innerText = +userScore.innerText + 1;
   }
    //if(computerChoice ==0)
    //{
    //    computerHandIcon.innerText=rockIcon;
    //}
    //else if(computerChoice==1)
    //{
    //    computerHandIcon.innerText=paperIcon;
    //}
    //else{
    //    computerHandIcon.innerText=scissorsIcon;
    //}
        
    },1500)
})

scissorsBtn.addEventListener('click',() => {
    console.log('scissors');
    result.innerText ="";       
     userHandIcon.innerText = '🤜';
    computerHandIcon.innerText = '🤛';
    userHandIcon.classList.add('shakeUserHands')
    computerHandIcon.classList.add('shakeComputerHands')
    setTimeout(() => {
    userHandIcon.classList.remove('shakeUserHands')
    computerHandIcon.classList.remove('shakeComputerHands')
    userHandIcon.innerText = scissorsIcon;

    const computerChoice = Math.floor(Math.random()*3)
    computerHandIcon.innerText = iconList[computerChoice];

    if(userHandIcon.innerText===computerHandIcon.innerText)
    {
        result.innerText = "Draw"
    }
   else if(computerHandIcon.innerText===paperIcon)
   {
        result.innerText = "You Won!!"
        userScore.innerText = +userScore.innerText + 1;
   }
   else{
        result.innerText = "Computer Won!!"
        computerScore.innerText = +computerScore.innerText + 1;
   }
    //if(computerChoice ==0)
    //{
    //    computerHandIcon.innerText=rockIcon;
    //}
    //else if(computerChoice==1)
    //{
    //    computerHandIcon.innerText=paperIcon;
    //}
    //else{
    //    computerHandIcon.innerText=scissorsIcon;
    //}
    },1500)
})