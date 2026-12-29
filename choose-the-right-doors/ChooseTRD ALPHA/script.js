let door1 = document.getElementById('door1')
let door2 = document.getElementById('door2')
let door3 = document.getElementById('door3')

let title = document.querySelector('#title p')
let startButton = document.getElementById('start')
let whoIsSus = ''

let isRound = false;
let numberClosedDoors = 3


function isClicked(door) {
    return door.style.backgroundColor === 'rgb(255, 221, 129)'
}

function isWrongDoor(door) {
    return door.style.backgroundColor === 'rgb(232, 53, 53)'
}

function gameStatus(door) {
    if(isWrongDoor(door)) {
        isRound = false;
        return 'game over'
    } else {
        return 'win'
    }
}
function generateRandomWrongDoor() {
    const randomWrongDoor = Math.floor(Math.random()*numberClosedDoors)
    switch (randomWrongDoor) {
        case 0:
            whoIsSus = 'door1'
            break;
        case 1:
            whoIsSus = 'door2'
            break;
        case 2:
            whoIsSus = 'door3'
            break;
    }
}

function play(door) {
    if(isRound && isClicked(door)) {
        numberClosedDoors--;
        if(door.id === whoIsSus) door.style.backgroundColor = 'rgb(232, 53, 53)'
        else door.style.backgroundColor = 'rgb(140, 243, 212)'
        if(gameStatus(door) === 'game over' ) {
            title.innerHTML = 'You lose!'
        }
        else if(gameStatus(door) === 'win' && numberClosedDoors === 1) {
            title.innerHTML = 'You won!'
            isRound = false;
        }

    }
}

function startRound() {
    numberClosedDoors = 3;
    isRound = true;
    door1.style.backgroundColor = 'rgb(255, 221, 129)';
    door2.style.backgroundColor = 'rgb(255, 221, 129)';
    door3.style.backgroundColor = 'rgb(255, 221, 129)';
    generateRandomWrongDoor()
}

door1.onclick = () => {
    play(door1)
}
door2.onclick = () => {
    play(door2)
}
door3.onclick = () => {
    play(door3)
}
startButton.onclick = () => {
    isRound = true;
    title.innerHTML = 'Start!'
    startRound()
}
