

let calculator_container = document.querySelector("#calculator_container")
let display_area = document.querySelector("#display_area")


calculator_container.addEventListener("click", e => {
    if (e.target.nodeName == "BUTTON") {
        switch (e.target.textContent) {
            case 'c':
                clearDisplay_area()
                break;
            case 'DEL':
                deleteOneValue()
                break
            case '=':
                evaluate()
                break   
            default:
                addDisplay_area(e.target.textContent)
        }
    }
})

function clearDisplay_area() {
    display_area.textContent = ""
} 

function addDisplay_area(value){
    display_area.textContent += value
}



function deleteOneValue() {
    display_area.textContent = display_area.textContent.slice(0, -1);
}



function evaluate() {
    try {
        display_area.textContent = eval(display_area.textContent);
    } catch (error) {
       alert("اكتب عدل يفاشل")
    }
}