const mapVar = document.getElementById('map')
const cellMapVar = document.getElementById('cell-template')
const divRow = document.getElementById('row-template')

const arrowUp = document.getElementById('move-up')
const arrowLeft = document.getElementById('move-left')
const arrowDown = document.getElementById('move-down')
const arrowRight = document.getElementById('move-right')

let positionX;
let positionY

let newPositionX = positionX
let newPositionY = positionY

const column = 4
const row = 6
for (let r = 0; r<column; r++) {
    for (let c = 0; c<row; c++) {
        if(c===0) {
            const cloneDivRow =  divRow.content.cloneNode(true)
            mapVar.appendChild(cloneDivRow)
        }
        const getRowDiv = mapVar.getElementsByClassName('row-cell')[r]
        const cloneCell = cellMapVar.content.cloneNode(true)
        getRowDiv.appendChild(cloneCell)

    }
}
function renderPlayer(x, y) {
    mapVar.getElementsByClassName('row-cell')[x].getElementsByClassName('cell')[y].style.backgroundColor = 'red'
}
function randomSpawn() {
    positionX = Math.floor(Math.random()*column)
    positionY = Math.floor(Math.random()*row)
    renderPlayer(positionX, positionY)
}

function clearMap() {
    document.querySelectorAll('.cell').forEach((cell) => {
        cell.style.backgroundColor = ''
    })
}

function showCoo(x, y) {
    document.getElementsByClassName('coo')[0].innerText = 'x: ' + x
    document.getElementsByClassName('coo')[1].innerText = 'y: ' + y
}

function movement() {
    arrowUp.addEventListener('click', () => {
        if((positionY+1)<row) {
            positionY++
            clearMap()
            renderPlayer(positionX, positionY)
            showCoo(positionX, positionY)
        }

    })
    arrowLeft.addEventListener('click', () => {
        if((positionX-1)>=0) {
            positionX--
            clearMap()
            renderPlayer(positionX, positionY)
            showCoo(positionX, positionY)
        }

    })
    arrowDown.addEventListener('click', () => {
        if((positionY-1)>=0) {
            positionY--
            clearMap()
            renderPlayer(positionX, positionY)
            showCoo(positionX, positionY)
        }

    })
    arrowRight.addEventListener('click', () => {
        if((positionX+1)<column) {
            positionX++
            clearMap()
            renderPlayer(positionX, positionY)
            showCoo(positionX, positionY)
        }

    })

}

randomSpawn()
document.getElementById('button-restart').onclick = () => {
    clearMap()
    randomSpawn()
    showCoo(positionX, positionY)
}

movement()
showCoo(positionX, positionY)
