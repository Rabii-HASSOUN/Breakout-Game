const border = document.getElementById('grid')
const scoreDisplay = document.getElementById('result')

const blockWidth = 100
const blockHeight = 15
const bordWidth = 785
const bordHeight = 410
const ballWidth = 25
const ballHeight = 25
let xBallSpeed = 5 * (Math.random() < 0.5 ? -1 : 1)
let yBallSpeed = 5
let currentPosition_U = [340, 8]
let currentPosition_B = [370, 25]
let scoreCount = 0
let begenningCount = 3
const beginingCountDisplay = document.getElementById('startDis')

scoreDisplay.innerHTML = scoreCount

// My blocks creater
class createBlock {
    constructor(xAxis, yAxis) {
        this.bottomLeft = [xAxis, yAxis]
        this.bottomRight = [xAxis + blockWidth, yAxis]
        this.topLeft = [xAxis, yAxis + blockHeight]
        this.topRight = [xAxis + blockWidth, yAxis + blockHeight]
    }
}

// My blocks
const blocks = [
    new createBlock(10, 380),
    //new createBlock(120, 380),
    new createBlock(230, 380),
    //new createBlock(340, 380),
    new createBlock(450, 380),
    //new createBlock(560, 380),
    new createBlock(670, 380),

    //new createBlock(10, 355),
    new createBlock(120, 355),
    //new createBlock(230, 355),
    new createBlock(340, 355),
    //new createBlock(450, 355),
    new createBlock(560, 355),
    //new createBlock(670, 355),

    new createBlock(10, 330),
    //new createBlock(120, 330),
    new createBlock(230, 330),
    //new createBlock(340, 330),
    new createBlock(450, 330),
    //new createBlock(560, 330),
    new createBlock(670, 330),
]

// Drawing Blocks
function addBlock() {
    for (let i = 0; i < blocks.length; i++) {
        const block = document.createElement('div')
        block.classList.add('block')
        block.style.left = blocks[i].bottomLeft[0] + 'px'
        block.style.bottom = blocks[i].bottomLeft[1] + 'px'
        border.appendChild(block)
    }
}

addBlock()


// Drawing my user block
const user_Block = document.createElement('div')
user_Block.classList.add('userBlock')
moveUser()
border.appendChild(user_Block)

/*********  

    I know i'm not respecting the order of calling the 
    functions but i wanna keep my code logicaly ordered.

**********/

// Move user
function moveUser() {
    user_Block.style.bottom = currentPosition_U[1] + 'px'
    user_Block.style.left = currentPosition_U[0] + 'px'
}

document.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowLeft':
            if (currentPosition_U[0] > 0) {
                currentPosition_U[0] -= 25
                moveUser()
            }
            break;
        case 'ArrowRight':
            if (currentPosition_U[0] < bordWidth - blockWidth) {
                currentPosition_U[0] += 25
                moveUser()
            }
            break;

    }
})


// Drawing a ball
const ball = document.createElement('div')
ball.classList.add('ball')
moveBall()
border.appendChild(ball)


// Move ball
function moveBall() {
    ball.style.bottom = currentPosition_B[1] + 'px'
    ball.style.left = currentPosition_B[0] + 'px'
}




const start = setInterval(() => {
    beginingCountDisplay.innerHTML = begenningCount
    if (begenningCount-- <= 0) {
        clearInterval(start)
        startGame()
        beginingCountDisplay.innerHTML = "GO!"
    }
}, 1000);




function startGame() {
    const moving_ball = setInterval(ballCollisions, 40)
    function ballCollisions() {
        currentPosition_B[0] += xBallSpeed
        currentPosition_B[1] += yBallSpeed
        moveBall()

        // Wall collisions
        if (currentPosition_B[1] > bordHeight - ballHeight) {
            currentPosition_B[1] = 384 // minus the all height
            yBallSpeed *= -1
        } else if (currentPosition_B[0] > bordWidth - ballWidth) {
            currentPosition_B[0] = 759 // minus the ball width
            xBallSpeed *= -1
        } else if (currentPosition_B[0] < 0) {
            currentPosition_B[0] = 1
            xBallSpeed *= -1
        } else if (currentPosition_B[1] < 0) {
            clearInterval(moving_ball)
            currentPosition_B[1] = 25
            currentPosition_B[0] = 370
            yBallSpeed *= -1
            moveBall()

        } else if (blocks.length === 0) {
            clearInterval(moving_ball)
            currentPosition_B[1] = 25
            currentPosition_B[0] = 370
            scoreDisplay.innerHTML = scoreCount
            beginingCountDisplay.innerHTML = 'GAME OVER'
        }

        // Blocks collisions
        blocks.forEach((block, index) => {
            if (
                (currentPosition_B[0] + ballWidth > block.bottomLeft[0] && currentPosition_B[0] < block.bottomRight[0]) &&
                (currentPosition_B[1] + ballHeight > block.bottomLeft[1] && currentPosition_B[1] < block.topRight[1])
            ) {
                const allBlocks = Array.from(document.querySelectorAll('.block'))
                allBlocks[index].classList.remove('block')
                blocks.splice(index, 1)
                scoreCount++
                scoreDisplay.textContent = scoreCount
                changeDirection()
            }
        })


        // User collisions
        if (
            currentPosition_B[0] + ballWidth > currentPosition_U[0] && currentPosition_B[0] < currentPosition_U[0] + blockWidth
            && currentPosition_B[1] + ballHeight > currentPosition_U[1] && currentPosition_B[1] < currentPosition_U[1] + blockHeight
            /***  Even though the current position of the user in the Y axes is always 20, stable***/
        ) {
            currentPosition_B[1] = currentPosition_U[1] + blockHeight + 1
            yBallSpeed *= -1
            xBallSpeed *= (1 * (Math.floor(Math.random() < 0.7 ? 1 : -1)))
            // for line 171 above, i just wanted to break the loop of having few blocks stuck and the 
            // ball going in the same direction around the wall without being able to reach to them
            // i hope that make sense :-]
        }

    }
}

// function ballCollisions() {
//     currentPosition_B[0] += xBallSpeed
//     currentPosition_B[1] += yBallSpeed
//     moveBall()

//     // Wall collisions
//     if (currentPosition_B[1] > bordHeight - ballHeight) {
//         currentPosition_B[1] = 384 // minus the all height
//         yBallSpeed *= -1
//     } else if (currentPosition_B[0] > bordWidth - ballWidth) {
//         currentPosition_B[0] = 759 // minus the ball width
//         xBallSpeed *= -1
//     } else if (currentPosition_B[0] < 0) {
//         currentPosition_B[0] = 1
//         xBallSpeed *= -1
//     } else if (currentPosition_B[1] < 0) {
//         clearInterval(moving_ball)
//         currentPosition_B[1] = 25
//         currentPosition_B[0] = 370
//         yBallSpeed *= -1
//         moveBall()

//     } else if (blocks.length === 0) {
//         clearInterval(moving_ball)
//         currentPosition_B[1] = 25
//         currentPosition_B[0] = 370
//         scoreDisplay.innerHTML = `${scoreCount} (GAME OVER)`
//     }

//     // Blocks collisions
//     blocks.forEach((block, index) => {
//         if (
//             (currentPosition_B[0] + ballWidth > block.bottomLeft[0] && currentPosition_B[0] < block.bottomRight[0]) &&
//             (currentPosition_B[1] + ballHeight > block.bottomLeft[1] && currentPosition_B[1] < block.topRight[1])
//         ) {
//             const allBlocks = Array.from(document.querySelectorAll('.block'))
//             allBlocks[index].classList.remove('block')
//             blocks.splice(index, 1)
//             scoreCount++
//             scoreDisplay.textContent = scoreCount
//             changeDirection()
//         }
//     })


//     // User collisions
//     if (
//         currentPosition_B[0] + ballWidth > currentPosition_U[0] && currentPosition_B[0] < currentPosition_U[0] + blockWidth
//         && currentPosition_B[1] + ballHeight > currentPosition_U[1] && currentPosition_B[1] < currentPosition_U[1] + blockHeight
//         /***  Even though the current position of the user in the Y axes is always 20, stable***/
//     ) {
//         currentPosition_B[1] = currentPosition_U[1] + blockHeight + 1
//         yBallSpeed *= -1
//         xBallSpeed *= (1 * (Math.floor(Math.random() < 0.7 ? 1 : -1)))
//         // for line 171 above, i just wanted to break the loop of having few blocks stuck and the 
//         // ball going in the same direction around the wall without being able to reach to them
//         // i hope that make sense :-]
//     }

// }



// Blocks' possible directions
function changeDirection() {
    if (xBallSpeed > 0 && yBallSpeed > 0) {
        yBallSpeed *= -1
    } else if (xBallSpeed < 0 && yBallSpeed > 0) {
        xBallSpeed *= -1
    } else if (xBallSpeed < 0 && yBallSpeed < 0) {
        yBallSpeed *= -1
    } else if (xBallSpeed > 0 && yBallSpeed < 0) {
        xBallSpeed *= -1
    }
}

/**********
    NOTE: 
    I wanna document a bug i have and it's solution.
    Well, the bug it that the ball sometimes when it hits the userBlock or the roof, it keeps
lagging up and down, its because when it happens a collision, i just reverse the direction, with
the same distance, imagine with me that when it gets outside, the didtance isn't enough to get out
so, it gonna stay out of the bord and it gonna change the direction, again and again because it's 
always outside, it gonna be like this: /\/\/\/\/\/\/\/\/\/° the direction of the ball, and we gonna 
stick in an infinite loop.
    Solution: each time the ball get out of the bord, i'll redraw it in the internal corner of
the bord rather than just changing the direction, because the distance can possibly not be enough
to get in the board.
  
**********/