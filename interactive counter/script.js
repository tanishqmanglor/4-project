let counter = document.querySelector(".counter");
let increment = document.getElementById("increment");
let decrement = document.getElementById("decrement");
let btn = document.querySelectorAll(".btn")

let count =0;

let interplus;
// this code for increment in h1 tag in inner html 

increment.addEventListener("mousedown",function(){
   interplus = setInterval(() => {
    
count++;

counter.innerHTML = count;

counter.style.color = "blue"



}, 100);

})

increment.addEventListener("mouseup",function(){

    clearInterval(interplus)
})

increment.addEventListener("mouseleave",function(){

    clearInterval(interplus)
})


//decriment h1 tsg in inner html
let intersub;
decrement.addEventListener("mousedown",function(){

 intersub = setInterval(() => {
    
    count--
    counter.textContent = count;

    counter.style.color = "red"


}, 100);


})


decrement.addEventListener("mouseup",function(){

clearInterval(intersub);


})
decrement.addEventListener("mouseleave",function(){

clearInterval(intersub);




})




