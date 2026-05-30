const fish = document.getElementById("Fish")
const fishtxt = document.getElementById("fishtext")
const fishdupli = document.getElementById("fishdupe")
const fishdur = document.getElementById("fishdur")

// const splat = document.getElementById("splat")

const splat = new Audio("0328.MP3")
const fishupgraade1 = document.getElementById("fishUp")
const costupg1text = document.getElementById("costupg1")
const fishupgraade2 = document.getElementById("fishSecond")
const fishupgraade3 = document.getElementById("fishThird")
const costupg3text = document.getElementById("costupg3")
const fishupgraade5 = document.getElementById("fishFifth")
const costupg5text = document.getElementById("costupg5")
const fishupgraade4 = document.getElementById("fishFourth")
const costupg4text = document.getElementById("costupg4")
const costupg2text = document.getElementById("costupg2")

let fishes = 0
let fishPerClick = 1
let fishPerSecond = 0
let costupg1 = 50
let costupg2 = 300
let costupg3 = 3000
let costupg4 = 15000
let costupg5 = 20000

async function loadData() {
  const url = "/api/data";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
    fishes = result.fishes
    fishPerClick = result.fishPerClick
    fishPerSecond = result.fishPerSecond
  } catch (error) {
    console.error(error.message);
}
}

async function saveData() {
   try {
     const response = await fetch("/api/data", {
    method: "POST",
    headers : {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ 
        fishes: fishes,
        fishPerClick : fishPerClick,
        fishPerSecond : fishPerSecond
    
    }),
    //
});
} catch(error) {
    console.error(error.message)
}
}

loadData()

updateText()

function fishupgrade2Code() {
    setInterval(() => {
        fishes += fishPerSecond
        updateText()
    }, 1000);
}

function updateText() {
    fishtxt.textContent = "Fishes : " + Math.round(fishes)
    fishdupli.textContent = "Fish per click : " + fishPerClick
    fishdur.textContent = "Fish per second : " + fishPerSecond
    costupg1text.textContent = Math.round(costupg1)
    costupg2text.textContent = Math.round(costupg2)
    costupg3text.textContent = Math.round(costupg3)
    costupg4text.textContent = Math.round(costupg4)
    costupg5text.textContent = Math.round(costupg5)
}

function splatsnd() {
    const clone = splat.cloneNode()
    clone.play()
}

fish.onclick = (e) => {
    const maths = Math.random() * 100
    console.log("clicked!")
    if (maths <= 99) {
        fishes += 1  * fishPerClick
    }
    else if (maths <= 1) {
        fishes += 100  * fishPerClick
    }
    fish.style.rotate = "" + (Math.random() * 45 - 22.5) + "deg"
    splatsnd()
    makeAFish()
    updateText()
}

fishupgraade1.onclick = (e) => {
    console.log("yuh")
    if (fishes >= costupg1) {
        fishes -= costupg1
     fishPerClick += 1
        costupg1 *= 1.07
        updateText()
    }
}

fishupgraade2.onclick = (e) => {
    console.log("yuh")
    if (fishes >= costupg2) {
        fishes -= costupg2
     fishPerSecond += 1
        costupg2 *= 1.07
        updateText()
    }
}

fishupgraade3.onclick = (e) => {
    console.log("yuh")
    if (fishes >= costupg3) {
        fishes -= costupg3
     fishPerClick += 15
        costupg3 *= 1.07
        updateText()
    }
}

fishupgraade4.onclick = (e) => {
    console.log("yuh")
    if (fishes >= costupg4) {
        fishes -= costupg4
     fishPerSecond += 25
        costupg4 *= 1.07
        updateText()
    }
}

fishupgraade5.onclick = (e) => {
    console.log("yuh")
    if (fishes >= costupg5) {
        fishes -= costupg5
     fishPerClick += 100
        costupg5 *= 1.07
        updateText()
    }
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
        }, 300);
    }, 1)
}

window.onbeforeunload = (e) => {
    saveData()
}

fishupgrade2Code()