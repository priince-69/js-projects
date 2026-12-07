let randomBtn = document.querySelector(".randomBtn")
let applyBtn = document.querySelector(".applyBtn")
let currentColorValue = document.querySelector(".currentColorValue")
let colorInput = document.querySelector('#colorInput')

let container = document.querySelector('.container')
const colorArray = [
  'red', 'blue', 'green', 'yellow', 'orange',
  'purple', 'pink', 'brown', 'black', 'white',
  'gray', 'cyan', 'magenta', 'lime', 'indigo',
  'violet', 'teal', 'gold', 'silver', 'coral',
  'salmon', 'crimson', 'maroon', 'navy', 'olive',
  'plum', 'orchid', 'tan', 'khaki', 'turquoise'
];


const generateRandomColor = ()=>{
    const randomNumber = Math.floor(Math.random()*colorArray.length)
    return colorArray[randomNumber]
}

const changeColor = (color)=>{
    container.style.backgroundColor = color;
    currentColorValue.innerText= color
}

const handleRandomBtnClick = ()=>{
    let color = generateRandomColor();
    changeColor(color)

}

const handleApplyBtnClick = ()=>{
  const color = colorInput.value
  changeColor(color)
}

randomBtn.addEventListener('click', handleRandomBtnClick)
applyBtn.addEventListener("click", handleApplyBtnClick)