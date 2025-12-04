var calcScreen = document.querySelector(".calc-screen")
var clear = document.getElementById("clear")
var del = document.getElementById("delete")
var equal = document.getElementById("equal")
var numOp = document.querySelectorAll(".btns .num-op")
var zero = document.getElementById("zero")


numOp.forEach(function(btn){
    btn.onclick = function(){
        zero.style.display = "none"
        calcScreen.innerHTML += btn.textContent
    }
})

equal.onclick = function(){
    if(calcScreen.innerHTML != ""){
    calcScreen.innerHTML = eval(calcScreen.innerText)

    }
}

clear.onclick = function(){
    calcScreen.innerHTML = ""
    if(calcScreen.innerHTML == ""){
     zero.style.display = "block"
 }

}

del.onclick = function(){
   calcScreen.innerHTML = calcScreen.innerHTML.slice(0 , -1)
     if(calcScreen.innerHTML == ""){
     zero.style.display = "block"
 }
    // var arr = calcScreen.innerHTML.split("")
    // arr.pop()
    // var text = arr.join("")
    // calcScreen.innerHTML = text
}

