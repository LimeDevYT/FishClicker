const fish = document.getElementById("Fish")
let fishes = 0
const fishtxt = document.getElementById("fishtext")
// const splat = document.getElementById("splat")
const splat = new Audio("0328.MP3")

function splatsnd() {
    const clone = splat.cloneNode()
    clone.play()
}

fish.onclick = (e) => {
    console.log("clicked!")
    fishes += 1
    fishtxt.textContent = "Fishes : " + fishes
    fish.style.rotate = "" + (Math.random() * 45 - 22.5) + "deg"
    splatsnd()
    makeAFish()
}

function makeAFish() {
    const newFish = document.createElement("div")
    newFish.className = "madeFish"
    const fishImg = document.createElement("img")
    fishImg.src = "fih.png"
    const rect = fish.getBoundingClientRect()
    newFish.style.left = "calc(" + (rect.left + rect.width / 2) + "px - 2vw)"
    newFish.style.top = "calc(" + (rect.top + rect.height / 2) + "px - 2vh)"
    newFish.appendChild(fishImg)
    document.body.appendChild(newFish)
    setTimeout(() => {
        const fishMath = Math.random() * 2
        if (fishMath >= 0 && fishMath <= 1) {
              newFish.style.left = Math.random() * 98 + "vw"
              newFish.style.top = 98 + "vh"
        }
        else if (fishMath >= 1 && fishMath <= 2) {
              newFish.style.left = Math.random() * 98 + "vw"
              newFish.style.top = 0 + "vh"
        }
        setTimeout(() => {
             document.body.removeChild(newFish)
        }, 1000);
    }, 1)
}