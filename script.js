const CLOUDS_SCROLL_FACTOR = 0.5
const DEBRIS_SCROLL_FACTOR = 0.25

document.body.onscroll = (event) => {
    let scrollAmount = document.body.parentElement.scrollTop
    // console.log(scrollAmount)

    let cloudsElement = document.getElementById("clouds")
    cloudsElement.style.top = scrollAmount + "px"
    cloudsElement.style.backgroundPositionY = -scrollAmount * CLOUDS_SCROLL_FACTOR + "px"

    debrisCanvas.style.top =  scrollAmount + "px"
    renderY = -scrollAmount * DEBRIS_SCROLL_FACTOR
    // finalDebrisPoints = []
    for (let i = 0; i < debrisPoints.length; i++) {
        finalDebrisPoints[i][1] = debrisPoints[i][1] + renderY
    }
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
    drawFullDebrisPath(finalDebrisPoints, imageNodes)
    // console.log("DRAW")
}


let debrisCanvas = document.createElement("canvas")
debrisCanvas.id = "debrisCanvas"
debrisCanvas.width = document.body.clientWidth
debrisCanvas.height = document.body.clientHeight
let ctx = debrisCanvas.getContext("2d")
debrisCanvas.classList.add("debris")
document.body.appendChild(debrisCanvas)
let renderY = 0

let imageSources = ["rock-2.png","rock-2.png", "rock-3.png"]
let imageNodes
let debrisPoints
let finalDebrisPoints

setup()

function setup() {
    debrisPoints = generateDebrisPath(ctx.canvas.height / 2)
    finalDebrisPoints = []
    for (let i = 0; i < debrisPoints.length; i++) {
        finalDebrisPoints.push([debrisPoints[i][0], debrisPoints[i][1] + renderY, Math.floor(Math.random() * imageSources.length)])
    }
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
    imageNodes = createImageNodes(imageSources)
    imageNodes[imageNodes.length - 1].onload = (event) => {
        drawFullDebrisPath(finalDebrisPoints, imageNodes)
    }
}

function createImageNodes(imageSources) {
    let imageNodes = []
    for (let i = 0; i < imageSources.length; i++) {
        let image = document.createElement("img")
        image.src = imageSources[i]
        image.classList.add("nearest-neighbour")
        imageNodes.push(image)
    }
    return imageNodes
}


function generateDebrisPath(posY) {
    let WIDTH = ctx.canvas.width
    let HEIGHT = ctx.canvas.height
    // bounds:
    //  leftmost:   x = 0
    //  rightmost:  x = WIDTH
    //  topmost:    y = posY - HEIGHT / 2
    //  bottommost: y = posY + HEIGHT / 2
    
    let points = []
    let x = WIDTH / 2
    let y = posY
    points.push([x, y])
    let STEP_LENGTH = 140
    for (let i = 0; i < 4; i++) {
        let direction = Math.PI + Math.PI / 4 * (Math.random() * 2 - 1)
        x += (STEP_LENGTH * (2 * Math.random() + 1)) * Math.cos(direction)
        y += (STEP_LENGTH * (2 * Math.random() + 1)) * Math.sin(direction)
        points.push([x, y])
    }
    x = WIDTH / 2
    y = posY
    for (let i = 0; i < 4; i++) {
        let direction = Math.PI / 4 * (Math.random() * 2 - 1)
        x += (STEP_LENGTH * (Math.random() + 1)) * Math.cos(direction)
        y += (STEP_LENGTH * (Math.random() + 1)) * Math.sin(direction)
        points.push([x, y])
    }

    return points
}

function drawDebris(x, y, image) {
    ctx.drawImage(image, Math.floor(x - image.width / 2), Math.floor(y - image.height / 2))
}

function drawFullDebrisPath(debrisPoints, imageNodes) {
    for (let i = 0; i < debrisPoints.length; i++) {
        // let randomImage = imageNodes[Math.floor(Math.random() * imageNodes.length)]
        drawDebris(debrisPoints[i][0], debrisPoints[i][1], imageNodes[debrisPoints[i][2]])
    }
}